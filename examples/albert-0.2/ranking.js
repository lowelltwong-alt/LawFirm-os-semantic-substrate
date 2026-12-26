function compare(panel) {
  const { docs, queries } = panel;
  const methodNames = ["bm25", "passage_bm25", "semantic", "hybrid", "grounded"];
  const scoredFactFields = new Set(["subject", "issue", "outcome", "kind", "role"]);

  function tokens(text) {
    return text.normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  }

  function frequencies(words) {
    const counts = new Map();
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
    return counts;
  }

  function buildBm25(sequences) {
    const entries = sequences.map(words => ({ length: words.length, counts: frequencies(words) }));
    const df = new Map();
    for (const { counts } of entries) {
      for (const word of counts.keys()) df.set(word, (df.get(word) ?? 0) + 1);
    }
    const avgLength = entries.reduce((total, entry) => total + entry.length, 0) / entries.length || 1;
    const idf = new Map([...df].map(([word, count]) => [
      word,
      Math.log1p((entries.length - count + 0.5) / (count + 0.5))
    ]));
    return {
      idf,
      score(i, queryWords) {
        const { length, counts } = entries[i];
        const k1 = 1.2;
        const b = 0.75;
        const normalization = k1 * (1 - b + b * length / avgLength);
        let sum = 0;
        for (const word of queryWords) {
          const frequency = counts.get(word) ?? 0;
          if (frequency) sum += idf.get(word) * frequency * (k1 + 1) / (frequency + normalization);
        }
        return sum;
      }
    };
  }

  function passages(text) {
    const chunks = [];
    for (const sentence of text.split(/[\r\n]+|[.!?]+(?:\s+|$)/u)) {
      const words = tokens(sentence);
      for (let start = 0; start < words.length; start += 64) {
        chunks.push(words.slice(start, start + 80));
        if (start + 80 >= words.length) break;
      }
    }
    return chunks;
  }

  function buildDistributionalVectors(sequences) {
    // A four-token context window gives each term a sparse positive-PMI vector.
    // Learn contexts exclusively from document text.
    const counts = new Map();
    const marginals = new Map();
    let events = 0;
    for (const words of sequences) {
      for (let i = 0; i < words.length; i++) {
        const term = words[i];
        if (!counts.has(term)) counts.set(term, new Map());
        const row = counts.get(term);
        for (let j = Math.max(0, i - 4); j <= Math.min(words.length - 1, i + 4); j++) {
          if (i === j || term === words[j]) continue;
          const context = words[j];
          row.set(context, (row.get(context) ?? 0) + 1);
          marginals.set(term, (marginals.get(term) ?? 0) + 1);
          events++;
        }
      }
    }
    const vectors = new Map();
    for (const [term, countsByContext] of counts) {
      const vector = new Map();
      for (const [context, count] of countsByContext) {
        const pmi = Math.log(count * events / (marginals.get(term) * marginals.get(context)));
        if (pmi > 0) vector.set(context, pmi);
      }
      vectors.set(term, normalizedVector(vector));
    }
    return vectors;
  }

  function normalizedVector(vector) {
    let squares = 0;
    for (const weight of vector.values()) squares += weight * weight;
    const norm = Math.sqrt(squares);
    if (norm) {
      for (const [feature, weight] of vector) vector.set(feature, weight / norm);
    }
    return vector;
  }

  function centroid(words, vectors, idf) {
    const result = new Map();
    for (const [term, count] of frequencies(words)) {
      const vector = vectors.get(term);
      if (!vector) continue;
      const weight = Math.sqrt(count) * idf.get(term);
      for (const [feature, strength] of vector) {
        result.set(feature, (result.get(feature) ?? 0) + strength * weight);
      }
    }
    return normalizedVector(result);
  }

  function cosine(left, right) {
    let score = 0;
    for (const [term, weight] of left) score += weight * (right.get(term) ?? 0);
    return score;
  }

  function tagSet(tags) {
    return new Set(tags.map(tag => tag.normalize("NFKC").trim().toLowerCase()).filter(Boolean));
  }

  function normalizedScores(scores) {
    const max = scores.reduce((largest, score) => Math.max(largest, score), 0);
    return max > 0 ? scores.map(score => score / max) : scores;
  }

  function rank(scores, eligible) {
    return docs.map((doc, i) => ({ id: doc.id, score: scores[i], i }))
      .filter(row => eligible ? eligible[row.i] : row.score > 0)
      .sort((left, right) => right.score - left.score ||
        (left.id < right.id ? -1 : Number(left.id > right.id)))
      .map(({ id }) => id);
  }

  const tokenDocs = docs.map(doc => tokens(doc.text));
  const documentIndex = buildBm25(tokenDocs);
  const chunksByDoc = docs.map(doc => passages(doc.text));
  const passageIndex = buildBm25(chunksByDoc.flat());
  const starts = [];
  let next = 0;
  for (const chunks of chunksByDoc) {
    starts.push(next);
    next += chunks.length;
  }
  const vectors = buildDistributionalVectors(tokenDocs);
  const docCentroids = tokenDocs.map(words => centroid(words, vectors, documentIndex.idf));
  const docTags = docs.map(doc => tagSet(doc.tags));

  const rankings = queries.map(query => {
    const words = tokens(query.text);
    const uniqueWords = new Set(words);
    const documentScores = docs.map((_, i) => documentIndex.score(i, uniqueWords));
    const passageScores = chunksByDoc.map((chunks, i) =>
      chunks.reduce((highest, _, j) => Math.max(highest, passageIndex.score(starts[i] + j, uniqueWords)), 0)
    );
    const normalizedPassages = normalizedScores(passageScores);
    const lexical = normalizedScores(documentScores).map((score, i) =>
      0.4 * score + 0.6 * normalizedPassages[i]
    );
    const queryCentroid = centroid(words, vectors, documentIndex.idf);
    const semanticScores = docCentroids.map(vector => cosine(queryCentroid, vector));
    const normalizedSemantic = normalizedScores(semanticScores);
    const hybridWithoutTags = lexical.map((score, i) => 0.65 * score + 0.35 * normalizedSemantic[i]);
    const queryTags = tagSet(query.tags);
    const hybrid = hybridWithoutTags.map((score, i) => {
      if (!queryTags.size) return score;
      let matches = 0;
      for (const tag of queryTags) if (docTags[i].has(tag)) matches++;
      return 0.8 * score + 0.2 * matches / queryTags.size;
    });
    const constraints = Object.entries(query.where ?? {});
    const eligible = constraints.length ? docs.map(doc =>
      doc.facts.some(fact => constraints.every(([field, value]) =>
        scoredFactFields.has(field) && Object.hasOwn(fact, field) && fact[field] === value
      ))
    ) : undefined;
    return {
      id: query.id,
      methods: {
        bm25: rank(documentScores),
        passage_bm25: rank(lexical),
        semantic: rank(semanticScores),
        hybrid: rank(hybrid),
        grounded: rank(hybrid, eligible)
      },
      noTags: { hybrid: rank(hybridWithoutTags), grounded: rank(hybridWithoutTags, eligible) }
    };
  });

  // The answer key is opened only after every rank and the tag ablation are fixed.
  const keyById = new Map(panel.keys.map(key => [key.id, new Set(key.expected)]));
  if (keyById.size !== queries.length || panel.keys.length !== queries.length ||
      rankings.some(({ id }) => !keyById.has(id))) {
    throw new Error("Expected exactly one answer key per query ID");
  }

  function assess(name, rankingGroup) {
    let answerable = 0;
    let hitsAt1 = 0;
    let precision = 0;
    let recall = 0;
    let reciprocalRanks = 0;
    let expectedNoMatch = 0;
    let predictedNoMatch = 0;
    let correctNoMatch = 0;
    const errors = {
      falsePositiveNoMatch: [],
      falseAbstention: [],
      missedAt1: [],
      missedExpectedAt5: []
    };
    const perQuery = rankings.map(row => {
      const expected = keyById.get(row.id);
      const ranked = row[rankingGroup][name];
      const rankOfFirstExpected = ranked.findIndex(id => expected.has(id)) + 1;
      const top5 = ranked.slice(0, 5);
      const retrieved = new Set(top5.filter(id => expected.has(id)));
      const missedAt5 = [...expected].filter(id => !retrieved.has(id));
      if (!ranked.length) predictedNoMatch++;
      if (expected.size) {
        answerable++;
        if (rankOfFirstExpected === 1) hitsAt1++;
        else errors.missedAt1.push(row.id);
        if (!ranked.length) errors.falseAbstention.push(row.id);
        if (missedAt5.length) errors.missedExpectedAt5.push(row.id);
        precision += retrieved.size / 5;
        recall += retrieved.size / expected.size;
        if (rankOfFirstExpected) reciprocalRanks += 1 / rankOfFirstExpected;
      } else {
        expectedNoMatch++;
        if (!ranked.length) correctNoMatch++;
        else errors.falsePositiveNoMatch.push(row.id);
      }
      return {
        id: row.id,
        ranked,
        rankOfFirstExpected: rankOfFirstExpected || null,
        missedAt5
      };
    });
    return {
      metrics: {
        answerable,
        hitAt1: answerable ? hitsAt1 / answerable : null,
        precisionAt5: answerable ? precision / answerable : null,
        recallAt5: answerable ? recall / answerable : null,
        mrr: answerable ? reciprocalRanks / answerable : null,
        expectedNoMatch,
        predictedNoMatch,
        correctNoMatch
      },
      errors,
      perQuery
    };
  }

  const methods = Object.fromEntries(methodNames.map(name => [name, assess(name, "methods")]));
  const tagSensitivity = Object.fromEntries(["hybrid", "grounded"].map(name => {
    const top1Changed = [];
    const top5Changed = [];
    for (const row of rankings) {
      const original = row.methods[name];
      const ablated = row.noTags[name];
      if (original[0] !== ablated[0]) top1Changed.push(row.id);
      if (JSON.stringify(original.slice(0, 5)) !== JSON.stringify(ablated.slice(0, 5))) {
        top5Changed.push(row.id);
      }
    }
    return [name, { top1Changed, top5Changed, withoutTagsMetrics: assess(name, "noTags").metrics }];
  }));
  return {
    queryCount: queries.length,
    documentCount: docs.length,
    metricPopulation: "Answerable queries only for ranking metrics; precision@5 uses five slots.",
    methods,
    tagSensitivity
  };
}
