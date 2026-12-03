# Nationwide courts of last resort: source assessment

## Finding

There is an authoritative nationwide source for the **structure and role** of courts of last resort, but I could not retrieve and deterministically parse one uniform, current directory of their exact formal display names in this session. I therefore did not create `national.json` or infer a 50-state name list from common naming conventions.

The best current orientation source is the National Center for State Courts (NCSC) Court Statistics Project's **2022 State Court Organization / State Court Structures** charts at <https://cspbr.azurewebsites.net/>. NCSC describes this as state-by-state appellate and trial court structure information; its newer [2024 Appellate Court Structures report](https://ncsc.contentdm.oclc.org/digital/api/collection/appellate/id/1245/download) calls the court of last resort the state's highest appellate authority and distinguishes it from intermediate appellate courts. The current interactive charts endpoint was inaccessible to the web retriever, so a 50-row name/function extraction could not be validated from it.

For a nationwide **historical cross-check**, the official Bureau of Justice Statistics (BJS) [State Court Organization, 2011](https://bjs.ojp.gov/data-collection/census-state-court-organization) publication's Appendix Table 1 lists appellate court names across the 50 states and the District of Columbia. Because both Texas and Oklahoma have two high courts, that scope has 53 courts of last resort. It is not suitable as a current exact-name directory: Maryland subsequently renamed its top court, and the chart is a 2011 snapshot. The [March 2026 NCSC State Court Guide](https://www.ncsc.org/sites/default/files/media/document/State-Court-Guide-to-Statistical-Reporting.pdf) gives the current national definition and warns that court names vary, but it does not provide the complete exact-name roster in its text.

The U.S. Department of Justice's [state court resources directory](https://www.justice.gov/jmd/ls/state) links to each state's judiciary website. That is useful for routing to primary sources, but it is a link directory rather than a verified list of each highest court's formal name.

## Exact-name/function checks from primary court pages

- **New York — Court of Appeals.** The official [New York Courts appellate-courts page](https://www.nycourts.gov/appellate-courts) says the Court of Appeals is the state's highest court. New York's Supreme Court is a trial court; its Appellate Divisions are intermediate appellate courts. See the official [Court of Appeals system outline](https://www.nycourts.gov/ctapps/outline.htm).
- **Maryland — Supreme Court of Maryland.** The official [Maryland Judiciary announcement](https://www.mdcourts.gov/media/news/2022/pr20221214) says the former Court of Appeals of Maryland was renamed the Supreme Court of Maryland effective December 14, 2022.
- **Texas — Supreme Court of Texas (civil and juvenile) and Court of Criminal Appeals (criminal).** The official [Supreme Court page](https://www.txcourts.gov/supreme) calls it the court of last resort for civil matters; the official [Court of Criminal Appeals page](https://www.txcourts.gov/cca/) calls it the highest court for criminal cases.
- **Oklahoma — Supreme Court and Court of Criminal Appeals.** The official [Oklahoma Courts directory](https://www.oscn.net/applications/oscn/start.asp?viewType=COURTS) states that the Supreme Court decides civil matters and the Court of Criminal Appeals decides criminal matters, describing Oklahoma as having two courts of last resort.

## Coverage and cautions

Coverage reviewed: 50-state nationwide scope; the BJS historical table also includes the District of Columbia. Current structure orientation is nationally supported by NCSC, and the four notable naming/function cases above are verified on official judiciary pages. **No uniform current exact-name roster was produced.** In particular, do not treat historical BJS names as current Maryland labels, label New York's Supreme Court as the state high court, or collapse Texas and Oklahoma to a single court each. Next step for a 50-state JSON roster is to retrieve the NCSC 2022 per-state charts (or another current NCSC/COSCA export) and confirm each exact label against its state's own judiciary page before marking it verified.
