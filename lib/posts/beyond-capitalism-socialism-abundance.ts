import type { Post } from "@/lib/blog";

type Source = { title: string; links: { label: string; url: string }[] };

/** Every source in citation order; [n] in the text is sources[n - 1]. Titles must not contain double quotes. */
const sources: Source[] = [
  { title: "Meta Platforms, 2026 proxy statement (DEF 14A, ownership as of 1 April 2026) and information statement (PRE 14C, October 2026), US SEC", links: [{ label: "Proxy statement", url: "https://www.sec.gov/Archives/edgar/data/1326801/000162828026025532/meta-20260416.htm" }, { label: "October filing", url: "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066710/meta-20261021.htm" }] },
  { title: "Federal Reserve, Distributional Financial Accounts, Q2 2026, via FRED", links: [{ label: "Top 1%", url: "https://fred.stlouisfed.org/series/WFRBST01122" }, { label: "90th to 99th", url: "https://fred.stlouisfed.org/series/WFRBSN09149" }, { label: "50th to 90th", url: "https://fred.stlouisfed.org/series/WFRBSN40176" }, { label: "Bottom 50%", url: "https://fred.stlouisfed.org/series/WFRBSB50203" }] },
  { title: "Constitution of the People's Republic of China, Articles 11 and 15", links: [{ label: "Official English text", url: "https://english.www.gov.cn/archive/lawsregulations/201911/20/content_WS5ed8856ec6d0b3f0e9499913.html" }] },
  { title: "US Census Bureau, QuickFacts: San Francisco city and county, American Community Survey 2020 to 2024", links: [{ label: "City", url: "https://www.census.gov/quickfacts/fact/table/sanfranciscocitycalifornia" }, { label: "County", url: "https://www.census.gov/quickfacts/fact/table/sanfranciscocountycalifornia/INC110224" }, { label: "Data USA summary", url: "https://datausa.io/profile/geo/san-francisco-ca" }] },
  { title: "Shanghai Municipal Statistics Bureau, 2024 Statistical Communiqué and Statistical Yearbook 2025, table 9.5", links: [{ label: "Communiqué", url: "https://tjj.sh.gov.cn/tjgb/20250324/a7fe18c6d5c24d66bfca89c5bb4cdcfb.html" }, { label: "Yearbook table", url: "https://tjj.sh.gov.cn/tjnj/2025tjnjen/E0905.htm" }] },
  { title: "US Census Bureau, QuickFacts: Detroit city, Michigan, American Community Survey 2020 to 2024", links: [{ label: "Official statistics", url: "https://www.census.gov/quickfacts/fact/table/detroitcitymichigan" }, { label: "Data USA summary", url: "https://datausa.io/profile/geo/detroit-mi" }] },
  { title: "OECD Economic Surveys: United States 2024, basic statistics", links: [{ label: "OECD", url: "https://www.oecd.org/en/publications/oecd-economic-surveys-united-states-2024_cdfff156-en/full-report/basic-statistics-of-united-states-2023_2cf3c488.html" }] },
  { title: "OECD Economic Surveys: Denmark 2026, basic statistics", links: [{ label: "OECD", url: "https://www.oecd.org/en/publications/oecd-economic-surveys-denmark-2026_3d6cb4b8-en/full-report/basic-statistics-of-denmark-2024_9949bd88.html" }] },
  { title: "World Bank and Development Research Center of the State Council, Four Decades of Poverty Reduction in China, 2022", links: [{ label: "Press release", url: "https://www.worldbank.org/en/news/press-release/2022/04/01/lifting-800-million-people-out-of-poverty-new-report-looks-at-lessons-from-china-s-experience" }, { label: "Report", url: "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099062124195027068" }] },
  { title: "World Bank, September 2026 Global Poverty Update", links: [{ label: "World Bank blog", url: "https://blogs.worldbank.org/en/opendata/september-2026-global-poverty-update-from-the-world-bank--one-in" }] },
  { title: "United Nations Development Programme, Human Development Index", links: [{ label: "Methodology and data", url: "https://hdr.undp.org/data-center/human-development-index" }] },
  { title: "OECD, Health at a Glance 2025: United States country profile", links: [{ label: "Country profile", url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/united-states_3517f35e-en.html" }] },
  { title: "OECD, Health at a Glance 2025: Denmark country profile", links: [{ label: "Country profile", url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/denmark_8675bb29-en.html" }] },
  { title: "IRENA, Renewable Power Generation Costs in 2024", links: [{ label: "Publication", url: "https://www.irena.org/Publications/2025/Jun/Renewable-Power-Generation-Costs-in-2024" }, { label: "TaiyangNews summary", url: "https://taiyangnews.info/business/irena-renewable-power-generation-costs-in-2024-report" }] },
  { title: "IRENA, Renewable Power Generation Costs in 2025", links: [{ label: "Publication", url: "https://www.irena.org/Publications/2026/Jul/Renewable-Power-Generation-Costs-in-2025" }, { label: "PV Tech summary", url: "https://www.pv-tech.org/solar-pv-lcoe-ticks-marginally-upwards-2025-irena/" }] },
  { title: "Schwellnus, Kappeler and Pionnier, Decoupling of Wages from Productivity: Macro-Level Facts, OECD Economics Department Working Paper No. 1373, 2017", links: [{ label: "OECD", url: "https://www.oecd.org/en/publications/decoupling-of-wages-from-productivity_d4764493-en.html" }, { label: "RePEc record", url: "https://ideas.repec.org/p/oec/ecoaaa/1373-en.html" }] },
  { title: "Brynjolfsson, Li and Raymond, Generative AI at Work, Quarterly Journal of Economics 140(2), 2025, pp. 889 to 942", links: [{ label: "Peer-reviewed study", url: "https://doi.org/10.1093/qje/qjae044" }] },
  { title: "International Labour Organization and NASK, Generative AI and Jobs: A Refined Global Index of Occupational Exposure, 2025", links: [{ label: "ILO news release", url: "https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows" }] },
  { title: "Stanford Encyclopedia of Philosophy, Socialism (conceptual reference)", links: [{ label: "Entry", url: "https://plato.stanford.edu/entries/socialism/" }] },
];

/** Footnote marker: opens a card with the source title and its first link (components/longform/Footnote.tsx). */
const ref = (...n: number[]) =>
  " " + n.map((x) => `[[${x}]](#ref-${x} "${sources[x - 1].title}||${sources[x - 1].links[0].url}")`).join("");

/**
 * Research article, written by Sameer Ahmad, 15 December 2026.
 * Figures were checked against the cited sources on 19 December 2026; see the notes in each caption.
 * Corrections made against the first draft: Federal Reserve shares (now 46.8 / 52.7 / 0.4),
 * Meta voting power (60.8% in the proxy table; the ~13.5% share figure is our own arithmetic),
 * Detroit per-capita income ($24,594) and rent ($1,074) confirmed 19 Dec via search results quoting Census QuickFacts. San Francisco city poverty 11.2% confirmed
 * via Data USA (ACS 2020–2024); the county page shows 11.3%.
 */
export const beyondCapitalismSocialismAbundance: Omit<Post, "date"> = {
  slug: "beyond-capitalism-socialism-economy-of-abundance",
  title: "Beyond Capitalism and Socialism: What If the Real Goal of an Economy Is Abundance?",
  excerpt:
    "An economy should be judged not only by how equal or how rich it is, but by the life its least wealthy citizen can actually live. Evidence from Meta, the Federal Reserve, three cities, Denmark, China, solar power and AI shows why.",
  updated: "2026-12-19",
  reviewed: "2026-12-19",
  readingTime: "22 min read",
  category: "Economics & Technology",
  authorSlug: "sameer-ahmad-basra",
  cover: "/blog/beyond-capitalism-socialism-cover.webp",
  archiveCovers: {
    year: "/blog/what-is-enough-sage.webp",
    month: "/blog/what-is-enough-library.webp",
  },
  coverSize: { width: 1536, height: 1024 },
  coverAlt:
    "Beyond Capitalism and Socialism, illustrated with a market basket of fresh tomatoes and greens",
  shortAnswer:
    "Judge an economy by the life its least wealthy citizen can actually live, not only by how equal or how rich it is. Meta's share structure, US and Danish health outcomes, falling solar costs and AI all point the same way: technology can make essentials abundant, but institutions decide who receives the gain.",
  stats: [
    { value: "0.4%", label: "of US household shares held by the bottom half, mid-2026" },
    { value: "2.1×", label: "US health spending per person compared with Denmark" },
    { value: "3.4 yrs", label: "longer life expectancy in Denmark than the US" },
    { value: "~90%", label: "fall in the cost of new solar power, 2010 to 2024" },
  ],
  content: [
    { type: "heading", text: "Introduction: are we asking the wrong economic question?" },
    {
      type: "paragraph",
      text: "For generations, economic debates have revolved around capitalism, socialism, communism, private ownership, wealth redistribution and inequality.",
    },
    {
      type: "paragraph",
      text: "Some argue that individuals should be free to build businesses, accumulate wealth and benefit from their investments. Others believe economic resources should be distributed more equally so that everyone can live with dignity.",
    },
    {
      type: "paragraph",
      text: "Both perspectives raise legitimate questions. Yet there is another question that deserves considerably more attention:",
    },
    {
      type: "quote",
      text: "What if the ultimate objective of an economy is not to make everyone equally wealthy, but to make essential resources so abundant and accessible that even its least wealthy citizens can enjoy a secure and dignified life?",
    },
    {
      type: "paragraph",
      text: "This distinction changes how we evaluate economic success. A society can be relatively equal while remaining materially poor. Another can be economically unequal while offering substantially better living conditions. Equally, a society can generate extraordinary wealth while leaving millions unable to afford housing, healthcare or other necessities.",
    },
    {
      type: "paragraph",
      text: "Neither equality nor aggregate wealth, considered independently, tells us enough about human prosperity. To understand what makes an economy genuinely successful, we must examine what it produces, who benefits from that production, what people can actually afford and how much freedom they possess to determine their own futures.",
    },
    {
      type: "paragraph",
      text: "Artificial intelligence and automation make these questions particularly relevant today.",
    },

    { type: "heading", text: "1. The Zuckerberg paradox: ownership, wealth and control" },
    {
      type: "paragraph",
      text: "Mark Zuckerberg's ownership of Meta Platforms offers a revealing starting point. Meta is one of the world's most valuable technology businesses. Yet its founder does not own a majority of the company's financial equity.",
    },
    {
      type: "paragraph",
      text: `Meta's 2026 proxy statement reports that, on 1 April 2026, Zuckerberg held 99.8% of the company's Class B shares and 60.8% of its total voting power. Using the share counts in the same table, his holdings come to about 13.5% of all outstanding Class A and Class B shares; that percentage is our calculation, as the filing itself reports voting power only. A preliminary information statement filed in October 2026 put his voting power at approximately 60.6%.${ref(1)}`,
    },
    {
      type: "paragraph",
      text: "This arrangement is possible because Meta operates a dual-class share structure. Ordinary Class A shares carry one vote each, while Class B shares carry ten votes each. The company therefore separates two concepts that are frequently treated as identical: economic ownership and corporate control.",
    },
    {
      type: "figure",
      n: 1,
      title: "Owning a minority, controlling the majority",
      takeaway: "On 1 April 2026 Zuckerberg owned about 13.5% of Meta's Class A and B shares but held 60.8% of the votes.",
      chart: {
        kind: "share-bands",
        bars: [
          { label: "Share of all Class A and Class B shares he owned", value: 13.5, display: "13.5%", rest: "other shareholders" },
          { label: "Share of total voting power he held", value: 60.8, display: "60.8%", rest: "all other votes" },
        ],
      },
      table: {
        headers: ["Measure, 1 April 2026", "Mark Zuckerberg"],
        rows: [
          ["Share of all Class A and Class B shares", "about 13.5%"],
          ["Share of total voting power", "60.8%"],
          ["Share of Class B shares", "99.8%"],
        ],
      },
      source: `Source: Meta Platforms, 2026 proxy statement (DEF 14A). Voting power and Class B share are as reported; the 13.5% ownership share is our calculation from the share counts in the same table.${ref(1)}`,
    },
    {
      type: "paragraph",
      text: "The October 2026 filing goes a step further. It discloses a plan, approved by written consent of the majority voting holders, to create a new non-voting Class C share and issue one to holders of every Class A and Class B share. Economic participation can widen while control stays exactly where it is.",
    },
    {
      type: "paragraph",
      text: "A significant proportion of Meta's financial ownership belongs to other investors, including individuals, institutional investors and investment funds. In principle, members of the public can participate in the economic growth of a corporation without founding it, working for it or directly managing its operations. At first glance, this distributed ownership may resemble a form of collective economic participation.",
    },
    {
      type: "paragraph",
      text: "However, it is not socialism in its conventional sense. It is a form of shareholder capitalism, in which financial participation generally depends on acquiring capital assets. The distinction matters because the opportunity to acquire ownership is not equivalent to the actual distribution of ownership.",
    },

    { type: "heading", text: "2. The difference between equal rights and equal economic power" },
    {
      type: "paragraph",
      text: "Public financial markets create opportunities for individuals to participate in corporate wealth. But these opportunities do not guarantee that corporate wealth is broadly distributed. The US Federal Reserve's Distributional Financial Accounts provide a striking illustration.",
    },
    {
      type: "figure",
      n: 2,
      title: "Who owns US household shares",
      takeaway: "The wealthiest 1% held almost half; the least wealthy half held 0.4%, less than half of one square.",
      chart: {
        kind: "waffle",
        parts: [
          { label: "Wealthiest 1%", value: 46.8, display: "46.8%", tone: "deep" },
          { label: "Next 49% (50th to 99th percentile)", value: 52.7, display: "52.7%", tone: "mid" },
          { label: "Least wealthy 50%", value: 0.4, display: "0.4%", tone: "ink" },
        ],
        callout: "Share of household corporate equities and mutual fund shares, Q2 2026. Each square is 1%.",
      },
      table: {
        headers: ["Wealth group", "Share of household corporate equities and mutual fund shares, Q2 2026"],
        rows: [
          ["Wealthiest 1%", "46.8%"],
          ["Next 49% (50th to 99th percentile)", "52.7%"],
          ["Least wealthy 50%", "0.4%"],
        ],
      },
      source: `Source: Federal Reserve Distributional Financial Accounts via FRED, as published 18 December 2026. The 52.7% adds the 90th–99th (41.6%) and 50th–90th (11.1%) percentile series; shares do not sum to exactly 100 because of rounding.${ref(2)}`,
    },
    {
      type: "paragraph",
      text: "The wealthiest 1% collectively held approximately half of the assets in this category, while the bottom half of households held less than 1%.",
    },
    {
      type: "paragraph",
      text: "This does not mean that the bottom half owns only 0.4% of all wealth. The figures concern a specific asset category. Nevertheless, they demonstrate a fundamental economic distinction. People may possess the legal right to participate in financial markets without possessing sufficient financial resources to participate meaningfully.",
    },
    {
      type: "paragraph",
      text: "A person struggling to afford rent, food and healthcare is unlikely to accumulate investments as rapidly as a person who already possesses substantial capital. Capitalism can create mechanisms through which ownership is distributed. It does not automatically ensure that those mechanisms produce broadly distributed wealth.",
    },
    {
      type: "paragraph",
      text: "The opposite distinction also matters: collective or state ownership does not automatically guarantee meaningful individual participation, personal freedom or accountability. Economic systems must therefore be evaluated through their real institutions and outcomes, rather than their theoretical promises alone.",
    },

    { type: "heading", text: "3. Capitalism, socialism and communism: beyond the labels" },
    {
      type: "paragraph",
      text: "Popular discussions frequently treat capitalism and socialism as complete opposites, while democracy is often incorrectly presented as another economic system. In reality, these concepts address different questions.",
    },
    {
      type: "list",
      items: [
        "**Capitalism** principally concerns private ownership of productive assets, markets and profit-driven investment.",
        "**Socialism** encompasses several traditions centred on social or collective ownership and control of productive resources. Some socialist traditions emphasise worker ownership, while others emphasise public institutions or state ownership.",
        "**Communism**, in classical Marxist theory, envisages a society without economic classes and with common ownership of productive resources. In its higher phase, distribution is understood in relation to people's needs rather than simply the quantity of labour they perform.",
        "**Democracy**, by contrast, primarily concerns political participation, public accountability and the distribution of political authority.",
      ],
    },
    {
      type: "paragraph",
      text: "These categories are not interchangeable. Modern economies rarely operate according to a single theoretical model. They combine markets, public infrastructure, taxation, private enterprise, regulation, social protection and varying degrees of state ownership.",
    },
    {
      type: "paragraph",
      text: `China illustrates this complexity particularly well. Article 15 of China's constitution describes its system as a socialist market economy. Article 11 recognises privately owned and individually operated businesses as "an important component" of that economy.${ref(3)} China's institutional model therefore combines substantial state involvement with private enterprise and market activity.`,
    },
    {
      type: "paragraph",
      text: "Russia, meanwhile, should not be classified as a continuation of the Soviet communist economy simply because of its history. Its post-Soviet economy includes private property, commercial enterprises and markets alongside substantial state influence.",
    },
    {
      type: "paragraph",
      text: "The United States also combines private enterprise with public education, social insurance, public infrastructure, regulation and government-funded research.",
    },
    {
      type: "paragraph",
      text: "The practical question is not whether a country perfectly conforms to an ideological definition. It is whether its actual institutions enable productive activity, protect individual rights and translate economic resources into better human outcomes.",
    },

    { type: "heading", text: "4. What real cities tell us about prosperity" },
    {
      type: "paragraph",
      text: "A comparison between San Francisco and Shanghai raises an important question: does a higher monetary income necessarily translate into a better standard of living?",
    },
    { type: "subheading", text: "San Francisco and Shanghai: official income data" },
    {
      type: "table",
      headers: ["Indicator", "San Francisco"],
      rows: [
        ["Median annual household income", "$140,970"],
        ["Annual per capita income", "$92,289"],
        ["Median monthly gross rent", "$2,476"],
        ["Reported poverty rate", "11.2%"],
      ],
      caption: `Source: US Census Bureau QuickFacts, American Community Survey 2020–2024, in 2024 dollars. San Francisco's city and county share one boundary; the poverty rate is the city estimate.${ref(4)}`,
    },
    {
      type: "table",
      headers: ["Indicator", "Shanghai, 2024"],
      rows: [
        ["Annual per capita disposable income", "CNY 88,366"],
        ["Annual per capita consumption expenditure", "CNY 52,722"],
        ["Urban per capita disposable income", "CNY 93,095"],
        ["Rural per capita disposable income", "CNY 45,644"],
        ["Real growth in per capita disposable income", "4.2%"],
      ],
      caption: `Source: Shanghai Municipal Statistics Bureau, 2024 statistical communiqué (preliminary figures) and Statistical Yearbook 2025.${ref(5)}`,
    },
    {
      type: "paragraph",
      text: "Both datasets describe genuine economic conditions, but they cannot be directly compared as though they measured identical things. San Francisco's per capita money income and Shanghai's per capita disposable income use different definitions. Household size, taxation, purchasing power, housing costs, public services and geographic boundaries also differ.",
    },
    {
      type: "paragraph",
      text: "The data do not establish that the poorest person in San Francisco is wealthier than the poorest person in Shanghai, or vice versa. Making such a claim would require harmonised information about lower-income households, housing expenditure, taxes, benefits and access to essential services.",
    },
    {
      type: "paragraph",
      text: "This limitation is not a reason to abandon the comparison. It is a reason to make it more rigorous.",
    },
    { type: "subheading", text: "San Francisco and Detroit: a more comparable example" },
    {
      type: "paragraph",
      text: "Two American cities provide a useful comparison because their headline indicators originate from the same statistical system.",
    },
    {
      type: "figure",
      n: 3,
      title: "San Francisco and Detroit, same statistical system",
      takeaway: "San Francisco's median household income was about 3.5 times Detroit's, yet more than one San Franciscan in nine was still counted as poor.",
      chart: {
        kind: "compare",
        a: "San Francisco",
        b: "Detroit",
        rows: [
          { label: "Median annual household income", a: "$140,970", b: "$39,938" },
          { label: "Annual per capita income", a: "$92,289", b: "$24,594" },
          { label: "Median monthly gross rent", a: "$2,476", b: "$1,074" },
          { label: "Reported poverty rate", a: "11.2%", b: "32.7%" },
        ],
      },
      table: {
        headers: ["Indicator", "San Francisco", "Detroit"],
        rows: [
          ["Median annual household income", "$140,970", "$39,938"],
          ["Annual per capita income", "$92,289", "$24,594"],
          ["Median monthly gross rent", "$2,476", "$1,074"],
          ["Reported poverty rate", "11.2%", "32.7%"],
        ],
      },
      source: `Source: US Census Bureau, American Community Survey 2020–2024 five-year estimates, in 2024 dollars.${ref(4, 6)}`,
    },
    {
      type: "paragraph",
      text: "San Francisco's median household income was approximately 3.53 times Detroit's. Its median gross rent was also approximately 2.31 times higher. However, despite San Francisco's considerably higher household incomes, its reported poverty rate remained above 11%.",
    },
    {
      type: "paragraph",
      text: "The presence of extraordinary economic wealth does not eliminate material deprivation automatically. Conversely, lower housing costs do not necessarily make a city more prosperous if employment opportunities, incomes and other resources remain limited.",
    },
    {
      type: "paragraph",
      text: "Even these comparisons have limitations. The official US poverty measure does not fully adjust for differences in local living costs. Citywide median rent and median household income also describe different statistical populations. A robust assessment of prosperity must consequently examine multiple indicators together rather than relying on a single income figure.",
    },

    { type: "heading", text: "5. Equality versus abundance: evidence from the United States and Denmark" },
    {
      type: "paragraph",
      text: "The debate between wealth creation and wealth distribution becomes clearer when we examine actual national outcomes. The OECD publishes internationally comparable measures of household income, inequality and relative poverty.",
    },
    {
      type: "figure",
      n: 4,
      title: "Inequality and relative poverty, 2022",
      takeaway: "Denmark had markedly lower income inequality and less than half the United States' relative poverty rate.",
      chart: {
        kind: "compare",
        a: "United States",
        b: "Denmark",
        rows: [
          { label: "Disposable income Gini coefficient", a: "0.395", b: "0.276", hint: "Lower means more equal" },
          { label: "Relative poverty rate", a: "18.0%", b: "6.3%", hint: "Income below half the national median" },
        ],
      },
      table: {
        headers: ["Indicator, 2022", "United States", "Denmark"],
        rows: [
          ["Disposable income Gini coefficient", "0.395", "0.276"],
          ["Relative poverty rate", "18.0%", "6.3%"],
        ],
      },
      source: `Source: OECD Economic Surveys, United States 2024 and Denmark 2026, basic statistics tables.${ref(7, 8)}`,
    },
    {
      type: "paragraph",
      text: "The Gini coefficient measures income inequality. A lower value indicates a more equal distribution. Relative poverty measures the proportion of people whose disposable household income, adjusted for household size, falls below half of the national median.",
    },
    {
      type: "paragraph",
      text: "These figures show that Denmark had considerably lower relative poverty and income inequality. However, relative poverty cannot independently establish which country's lowest-income residents enjoy greater absolute purchasing power. Each country's threshold is calculated relative to its own median income.",
    },
    {
      type: "paragraph",
      text: "A wealthy but unequal country can have a higher relative poverty rate than a less wealthy country. A relatively equal country can still experience serious material deprivation. To resolve this question properly, economists must compare purchasing-power-adjusted incomes at different points in the income distribution and account for public services and living costs.",
    },
    {
      type: "paragraph",
      text: "The objective is not merely to determine whether one society is more equal than another. It is to determine how well people actually live, particularly those with the fewest economic resources.",
    },

    { type: "heading", text: "6. China and the power of economic transformation" },
    {
      type: "paragraph",
      text: `One of the most significant poverty reduction achievements in modern history occurred in China. A joint study published by the World Bank and Chinese research institutions in 2022 found that, over approximately four decades, the number of people in China living below the international extreme poverty threshold of $1.90 per day had fallen by nearly 800 million.${ref(9)}`,
    },
    {
      type: "paragraph",
      text: "The report identified two complementary drivers. The first was widespread economic transformation, which increased productive capacity and created economic opportunities. The second was targeted assistance for communities and households that did not benefit sufficiently from general economic growth.",
    },
    {
      type: "paragraph",
      text: "The experience challenges the idea that poverty can be eliminated through redistribution alone. It also challenges the assumption that economic growth will automatically reach everyone without deliberate institutional support. Infrastructure, education, industrial development, competition and targeted poverty alleviation all contributed to the transformation.",
    },
    {
      type: "paragraph",
      text: "China's experience does not prove that its entire economic or political model should be universally adopted. Other countries operate under different institutional, demographic and historical conditions. It does, however, provide strong evidence that large-scale improvements in productive capacity, combined with mechanisms that reach disadvantaged populations, can fundamentally improve material living conditions.",
    },
    {
      type: "paragraph",
      text: `The global challenge remains substantial. The World Bank's September 2026 poverty update estimated that 824.3 million people lived in extreme poverty in 2024, representing 10.1% of the global population. This estimate uses the updated international poverty threshold of $3 per person per day, measured at 2021 purchasing power parity.${ref(10)}`,
    },
    {
      type: "paragraph",
      text: "The historical China study and the current global estimate use different poverty-line methodologies and should not be combined into a single direct numerical comparison. Nevertheless, the underlying message is clear: humanity has made considerable progress in generating material prosperity, but that prosperity remains unevenly accessible.",
    },

    { type: "heading", text: "7. Does investment create wealth or merely concentrate it?" },
    {
      type: "paragraph",
      text: "One of the most difficult questions in economic philosophy concerns the relationship between capital ownership and productive labour. Why can the wealth of a business owner increase enormously while the income of the people working within the business grows much more slowly? The answer requires distinguishing between wealth creation and the distribution of newly created wealth.",
    },
    {
      type: "paragraph",
      text: "Investment can finance research, infrastructure, productive equipment, software, workforce training and organisational development. When these investments enable society to produce more valuable goods or services using fewer resources, genuine economic value can be created. Investors may receive returns for providing capital, accepting uncertainty and bearing financial risk.",
    },
    {
      type: "paragraph",
      text: "However, workers, public infrastructure, scientific research, institutions and accumulated human knowledge also contribute to the value created by successful businesses. Financial returns do not provide a precise measurement of each contributor's individual productive contribution.",
    },
    {
      type: "paragraph",
      text: "Corporate market capitalisation presents another complication. When investors increase the price they are willing to pay for a company's shares, its market valuation rises. Shareholders become wealthier on paper. That increase does not necessarily correspond to an immediate increase in physical production, cash income or the availability of essential goods. Market valuations reflect expectations about future profits, growth opportunities, competitive advantages and risk.",
    },
    {
      type: "paragraph",
      text: "Some forms of wealth accumulation are closely linked to productive innovation. Others can emerge from scarcity, market dominance, preferential access or the ability to charge prices above competitive levels. Economists distinguish between productive returns and economic rents for this reason.",
    },
    {
      type: "paragraph",
      text: "The relevant question is not whether all investment profits are justified or unjustified. It is whether the institutions governing investment encourage genuine value creation, maintain competition and distribute economic opportunities fairly.",
    },

    { type: "heading", text: "8. Money is not the final form of wealth" },
    {
      type: "paragraph",
      text: "Money is indispensable in modern economies. It facilitates exchange, allows individuals to save and enables businesses to invest. But money is ultimately a means of obtaining resources and opportunities.",
    },
    {
      type: "paragraph",
      text: "The things people generally seek are more tangible: secure housing, nutritious food, reliable electricity, quality healthcare, education, transportation, financial security and time to spend with their families. An increase in nominal income becomes meaningful when it improves access to these outcomes.",
    },
    {
      type: "paragraph",
      text: `The United Nations Development Programme's Human Development Index was developed around this broader understanding of progress. The index measures health, education and income instead of treating economic production alone as the ultimate indicator of development.${ref(11)}`,
    },
    {
      type: "paragraph",
      text: "Healthcare provides a powerful real-world illustration.",
    },
    {
      type: "figure",
      n: 5,
      title: "Health spending and life expectancy",
      takeaway: "The United States spent about 2.1 times as much per person; Denmark recorded life expectancy 3.4 years higher.",
      chart: {
        kind: "bars",
        groups: [
          {
            label: "Health spending per person (USD PPP)",
            rows: [
              { label: "United States", value: 14885, display: "$14,885" },
              { label: "Denmark", value: 7071, display: "$7,071" },
              { label: "OECD average", value: 5967, display: "$5,967", tone: "mid" },
            ],
          },
          {
            label: "Life expectancy at birth (years)",
            rows: [
              { label: "United States", value: 78.4, display: "78.4" },
              { label: "Denmark", value: 81.8, display: "81.8" },
            ],
          },
        ],
        note: "Every bar starts at zero, so lengths compare fairly within each group.",
      },
      table: {
        headers: ["Indicator", "United States", "Denmark"],
        rows: [
          ["Health expenditure per person, USD PPP", "$14,885", "$7,071"],
          ["Life expectancy at birth", "78.4 years", "81.8 years"],
          ["OECD average health spend", "$5,967", "$5,967"],
        ],
      },
      source: `Source: OECD, Health at a Glance 2025, country profiles; latest year available in that edition.${ref(12, 13)}`,
    },
    {
      type: "paragraph",
      text: "The United States spent approximately 2.1 times as much per person on healthcare, while Denmark recorded life expectancy 3.4 years higher.",
    },
    {
      type: "paragraph",
      text: "This does not prove that healthcare spending alone determines life expectancy. Population health, lifestyle, social conditions and healthcare organisation all influence the outcome. Nor does it establish that every individual receives better medical treatment in Denmark.",
    },
    {
      type: "paragraph",
      text: "What it demonstrates is that greater financial expenditure does not automatically produce superior aggregate human outcomes. The ultimate measure of economic progress must account for the results achieved through spending, not merely the amount spent.",
    },

    { type: "heading", text: "9. Abundance through technology: the evidence from solar energy" },
    {
      type: "image-pair",
      images: [
        {
          src: "/blog/abundance-neighbourhood.webp",
          alt: "An illustrated row of homes with rooftop solar panels and vegetable gardens",
          width: 1536,
          height: 1024,
        },
        {
          src: "/blog/abundance-common-ground.webp",
          alt: "Neighbourhood illustration with solar panels and a shared garden in the centre",
          width: 1536,
          height: 1024,
        },
      ],
    },
    {
      type: "paragraph",
      text: "Technology can improve living standards by changing the real cost of producing essential resources. Solar energy demonstrates that abundance is not merely a theoretical economic idea.",
    },
    {
      type: "figure",
      n: 6,
      title: "The cost of new solar electricity, per kWh",
      takeaway: "From $0.417 in 2010 to $0.043 in 2024: a fall of about 90%. Circle areas are drawn to scale.",
      chart: {
        kind: "circles",
        items: [
          { label: "2010", value: 0.417, display: "$0.417" },
          { label: "2024", value: 0.043, display: "$0.043" },
        ],
      },
      table: {
        headers: ["Year", "Cost of electricity from new utility-scale solar PV, per kWh"],
        rows: [
          ["2010", "$0.417"],
          ["2024", "$0.043"],
        ],
      },
      source: `Source: IRENA, Renewable Power Generation Costs in 2024 (global weighted-average levelised cost of electricity).${ref(14)}`,
    },
    {
      type: "paragraph",
      text: `This represents an approximately 90% reduction. Technological improvements, manufacturing scale, supply-chain competition and accumulated expertise made solar electricity dramatically cheaper to generate. IRENA's subsequent 2025 cost report, published in 2026, found that solar generation costs remained around $44 per megawatt-hour, a marginal rise from $43 the year before.${ref(15)}`,
    },
    {
      type: "paragraph",
      text: "The importance of this development goes beyond the renewable energy industry. It shows that innovation can increase real economic prosperity by reducing the resources required to deliver a valuable service. When energy production becomes less expensive, businesses can potentially operate more efficiently, households can benefit from lower energy costs and new economic activities become commercially viable.",
    },
    {
      type: "paragraph",
      text: "However, lower generation costs do not necessarily translate into equally large reductions in household electricity bills. Transmission infrastructure, storage, taxes, financing, distribution costs and market regulation influence the final price paid by consumers. Technological abundance must therefore be accompanied by systems that deliver its benefits to end users.",
    },
    {
      type: "paragraph",
      text: "The same principle applies to other areas of the economy. The value of technological progress lies not only in producing better technology, but in making its practical benefits widely accessible.",
    },

    { type: "heading", text: "10. The productivity problem: when higher output does not produce higher wages" },
    {
      type: "paragraph",
      text: "A central assumption behind growth-oriented economics is that increased productivity will improve people's living standards. Historically, productivity growth has been essential to economic development. Yet its benefits are not always distributed proportionately.",
    },
    {
      type: "paragraph",
      text: `OECD research has documented a divergence between labour productivity and real median compensation across many advanced economies.${ref(16)} Two factors are particularly relevant: a declining proportion of economic income flowing to labour in some countries, and differences between the growth of average wages and the wages of typical workers.`,
    },
    {
      type: "paragraph",
      text: "This means businesses can become more productive without employees receiving an equivalent improvement in their financial circumstances. The implications are significant. Productivity is necessary for sustained improvements in material prosperity, but it is not sufficient to guarantee widely shared prosperity.",
    },
    {
      type: "paragraph",
      text: "Competition, labour market conditions, employee bargaining power, taxation, ownership structures and public institutions help determine how productivity gains are allocated. A productive economy creates the resources needed to improve living standards. An inclusive economy establishes mechanisms through which improvements can reach a broad population. A successful development strategy must consider both.",
    },

    { type: "heading", text: "11. Artificial intelligence: the next major test of economic abundance" },
    {
      type: "paragraph",
      text: "Artificial intelligence may transform the relationship between human labour, capital and productive capacity. Unlike technologies confined to a single industry, generative AI can potentially improve performance across software development, customer service, education, research and numerous professional activities.",
    },
    {
      type: "paragraph",
      text: `Evidence is already emerging from real workplaces. A peer-reviewed study published in the Quarterly Journal of Economics in 2025, conducted by Erik Brynjolfsson, Danielle Li and Lindsey Raymond, examined 5,172 customer-support agents. Access to a generative AI assistant increased the average number of customer issues resolved per hour by approximately 15%. The researchers also observed substantial differences in productivity gains across workers.${ref(17)}`,
    },
    {
      type: "paragraph",
      text: "This is evidence of improved productivity in a specific workplace context, not proof that AI will improve productivity by 15% across every profession or economy.",
    },
    {
      type: "paragraph",
      text: `The International Labour Organization's 2025 research, carried out with Poland's NASK, found that approximately one in four jobs globally had some potential exposure to generative AI. The study concluded that changes to existing jobs were more likely than complete replacement for many affected occupations.${ref(18)} Exposure is not a measurement of actual unemployment.`,
    },
    {
      type: "paragraph",
      text: "Nevertheless, the findings raise a fundamental economic question. If AI enables businesses to produce more valuable output with less human effort, who receives the additional economic benefit? The benefits can flow through several channels: lower consumer prices, higher employee wages, greater shareholder returns, improved service quality, shorter working hours or new investment.",
    },
    {
      type: "figure",
      n: 7,
      title: "Who receives the gain from AI?",
      takeaway: "One measured gain, several possible destinations. No technological law decides the split.",
      chart: {
        kind: "flow",
        from: { title: "+15% issues resolved per hour", note: "Customer-support agents with an AI assistant, one study" },
        to: [
          { label: "Lower prices or better service", note: "Customers" },
          { label: "Higher wages", note: "Workers" },
          { label: "Shareholder returns", note: "Owners" },
          { label: "Shorter hours", note: "Workers' time" },
          { label: "New investment", note: "Future capacity" },
        ],
        foot: "Competition, ownership, bargaining power and institutions decide how much goes where.",
      },
      table: {
        headers: ["Channel", "Who benefits"],
        rows: [
          ["Lower prices or better service", "Customers"],
          ["Higher wages", "Workers"],
          ["Shareholder returns", "Owners"],
          ["Shorter working hours", "Workers"],
          ["New investment", "Future productive capacity"],
        ],
      },
      source: `Source: the 15% gain is from Brynjolfsson, Li and Raymond (2025).${ref(17)} The five channels are the author's framework, not measured shares.`,
    },
    {
      type: "paragraph",
      text: "There is no technological law determining the distribution among these outcomes. An economy could become extraordinarily productive while concentrating ownership and financial power. Alternatively, competition, entrepreneurship, accessible technology and effective institutions could enable AI-generated productivity to improve living standards across society.",
    },
    {
      type: "paragraph",
      text: "The future depends not only on what artificial intelligence can accomplish, but also on the economic structures through which it is deployed.",
    },

    { type: "heading", text: "12. Towards a human-centred abundance economy" },
    {
      type: "image",
      src: "/blog/economy-of-abundance-street.webp",
      alt: "An illustrated neighbourhood with solar panels, vegetable gardens and people sharing a city block",
      width: 1600,
      height: 1067,
    },
    {
      type: "paragraph",
      text: "The evidence suggests that economic success cannot be reduced to a choice between unrestricted accumulation and complete equality. A more comprehensive framework would examine whether society achieves six complementary objectives.",
    },
    { type: "subheading", text: "Productive capacity" },
    {
      type: "paragraph",
      text: "An economy must continuously improve its ability to produce valuable goods and services through investment, technology, education and organisational efficiency. Distribution cannot permanently compensate for insufficient production.",
    },
    { type: "subheading", text: "Access to essential resources" },
    {
      type: "image",
      src: "/blog/what-is-enough-portrait.webp",
      alt: "A silver-haired woman with tomatoes, bread, a house key and a lamp beside the question What is enough?",
      width: 1536,
      height: 1024,
    },
    {
      type: "paragraph",
      text: "People must be able to obtain adequate housing, nutrition, healthcare, energy, education and other fundamental services. Economic abundance has limited social value if essential resources remain inaccessible to large parts of the population.",
    },
    { type: "subheading", text: "Broad economic participation" },
    {
      type: "paragraph",
      text: "People should have meaningful opportunities to develop businesses, acquire productive assets, build savings and benefit from economic growth. Participation should not be restricted in practice to those who already possess substantial wealth.",
    },
    { type: "subheading", text: "Individual freedom and economic security" },
    {
      type: "paragraph",
      text: "Individuals should possess the practical freedom to choose their occupations, pursue education, build enterprises and make important decisions about their lives. Economic security can support such freedom by reducing the consequences of illness, unemployment or other disruptive events.",
    },
    { type: "subheading", text: "Fair competition and institutional accountability" },
    {
      type: "paragraph",
      text: "Markets require institutions capable of discouraging fraud, exploitation, artificial scarcity and abusive market dominance. Neither private nor public concentration of economic power should be exempt from accountability.",
    },
    { type: "subheading", text: "Environmental sustainability" },
    {
      type: "paragraph",
      text: "Production must remain compatible with ecological limits and the long-term availability of essential resources. Abundance created by exhausting the resources required by future generations cannot represent durable prosperity.",
    },
    {
      type: "paragraph",
      text: "These principles do not constitute a new, empirically validated economic theory. They form a proposed framework for evaluating economic progress, drawing on existing research into productivity, inclusive growth, human development and economic institutions.",
    },

    { type: "heading", text: "13. How should we measure genuine economic progress?" },
    {
      type: "paragraph",
      text: "Gross domestic product remains important because it measures economic activity and productive output. However, GDP should be considered alongside indicators that reveal how economic growth affects real human lives. A more comprehensive assessment would include:",
    },
    {
      type: "table",
      headers: ["Dimension", "Meaningful measurement"],
      rows: [
        ["Production", "Real GDP per person and output per working hour"],
        ["Household prosperity", "Real median disposable household income"],
        ["Lower-income prosperity", "Purchasing power and disposable income of the bottom 10% and 20%"],
        ["Material security", "Food insecurity, homelessness and housing cost burden"],
        ["Healthcare", "Access, life expectancy and avoidable mortality"],
        ["Education", "Learning outcomes and access to educational opportunities"],
        ["Ownership", "Household participation in productive assets and distribution of financial wealth"],
        ["Economic freedom", "Practical opportunities for entrepreneurship and occupational mobility"],
        ["Time", "Working hours, leisure and unpaid care responsibilities"],
        ["Sustainability", "Resource efficiency, emissions and environmental quality"],
      ],
    },
    {
      type: "paragraph",
      text: "Some of these indicators already exist in international statistical frameworks. The contribution of the proposed approach is to consider them together when evaluating economic progress. An economy should receive credit for generating extraordinary productivity and innovation. But its success should also be examined through the living conditions of its least economically secure citizens.",
    },

    { type: "heading", text: "14. What this means for entrepreneurs and technology companies" },
    {
      type: "paragraph",
      text: "Businesses are not independent of these economic questions. Every successful enterprise makes choices about how technology, capital and labour interact.",
    },
    {
      type: "paragraph",
      text: "Entrepreneurs can create value by making previously expensive services more affordable, improving quality, reducing waste, expanding access and developing new commercial opportunities. Technology companies can help smaller businesses access capabilities that were previously available only to large corporations. Artificial intelligence can enable individuals and small teams to perform increasingly sophisticated work.",
    },
    {
      type: "paragraph",
      text: "However, automation does not automatically produce positive outcomes. Businesses must consider service quality, customer value, workforce development, fair compensation and the long-term sustainability of their operations.",
    },
    {
      type: "paragraph",
      text: "At Jadeed Solutions, this perspective provides a useful way to understand the broader purpose of technology and business development. Digital tools should not be evaluated solely by their ability to reduce costs or increase profits. They should also be evaluated by the opportunities they create, the problems they solve and the practical improvements they make possible.",
    },
    {
      type: "paragraph",
      text: "The commercial success of technology and its contribution to human prosperity need not be opposing objectives. The challenge is to design business models and economic institutions in which these objectives reinforce one another.",
    },
    {
      type: "callout",
      title: "Further reading from Jadeed Solutions",
      items: [
        "[Website development](/services/web-development) and [app development](/services/app-development) for service businesses",
        "[SEO](/services/seo) and [digital advertising](/services/digital-advertising), measured against real enquiries",
        "[Google Ads ROI fundamentals](/blog/google-ads-roi-fundamentals) and the [SEO checklist for 2026](/blog/seo-checklist-2026)",
        "[How we work](/how-it-works), [why we work as partners](/why-partnership) and [what our reports show](/reporting)",
      ],
    },

    { type: "heading", text: "Conclusion: a wealthier society should mean a better life" },
    {
      type: "paragraph",
      text: "The most important economic question may not be whether a society calls itself capitalist, socialist or something else. It may be whether the institutions operating within that society successfully transform human ingenuity, labour, natural resources and technology into broadly accessible prosperity.",
    },
    {
      type: "list",
      items: [
        "**Equality matters** because extreme concentrations of economic power can restrict opportunities and leave large populations unable to participate meaningfully in growth.",
        "**Productivity matters** because lasting improvements in material living standards require the creation of valuable resources.",
        "**Freedom matters** because human beings seek more than material security. They also seek autonomy, opportunity and the ability to shape their futures.",
      ],
    },
    {
      type: "paragraph",
      text: "These objectives should not be treated as mutually exclusive. The challenge for the coming decades is to combine productive innovation with institutions that enable its benefits to reach a broad population. Artificial intelligence makes this challenge particularly urgent. It may expand productive capacity substantially, but technology alone cannot decide how the resulting prosperity will be shared.",
    },
    {
      type: "paragraph",
      text: "The ultimate achievement of an economy should not be measured exclusively by the fortune of its wealthiest individual, the market valuation of its largest corporation or the amount of money circulating within its financial system. It should also be measured by the life that its least wealthy citizen is genuinely able to live.",
    },
    {
      type: "quote",
      text: "The objective is not necessarily a world in which everyone possesses the same amount of money. It is a world in which economic differences no longer condemn people to deprivation, insecurity or a lack of opportunity.",
    },

    { type: "heading", text: "Research references" },
    {
      type: "sources",
      reviewed: "2026-12-19",
      note: "Tap any [n] in the text to see its source without leaving your place.",
      items: sources,
    },
    {
      type: "paragraph",
      text: "*Research note: This article combines published empirical evidence with the author's economic interpretation. Statistical periods and methodologies vary between sources. It does not claim to establish causal relationships through descriptive comparisons alone, and the proposed framework has not been independently validated. Figures were checked against the cited sources on 19 December 2026.*",
    },
  ],
  faqs: [
    {
      q: "What is an abundance economy?",
      a: "In this article, an economy judged by how far it makes essential resources, such as housing, food, energy, healthcare and education, so plentiful and affordable that even its least wealthy citizens can live securely, rather than by total wealth or equality alone.",
    },
    {
      q: "Is owning shares in a company like Meta a form of socialism?",
      a: "No. Public share ownership lets many people take part in a company's economic growth, but it is shareholder capitalism: participation depends on buying capital assets, and control can stay concentrated. At Meta, the founder held 60.8% of voting power in April 2026 while owning roughly 13.5% of the shares.",
    },
    {
      q: "Does a lower relative poverty rate mean the poor are better off?",
      a: "Not on its own. Relative poverty is measured against each country's own median income, so it shows inequality at the bottom, not absolute living standards. Comparing purchasing-power-adjusted incomes of the lowest earners, plus public services and living costs, is needed to answer that.",
    },
    {
      q: "Will AI make everyone richer?",
      a: "Not automatically. Early studies show real productivity gains in specific jobs, such as a 15% average rise in issues resolved per hour for customer-support agents, but who receives those gains depends on competition, ownership, wage bargaining and institutions, not on the technology itself. [Section 11](#11-artificial-intelligence-the-next-major-test-of-economic-abundance) covers the evidence.",
    },
    {
      q: "What does the 0.4% figure measure?",
      a: "The share of US household-sector corporate equities and mutual fund shares held by the least wealthy half of households in the second quarter of 2026, from the Federal Reserve's Distributional Financial Accounts. It is not their share of all wealth. [Section 2](#2-the-difference-between-equal-rights-and-equal-economic-power) explains it.",
    },
    {
      q: "Why compare San Francisco with Detroit rather than with Shanghai?",
      a: "Both US figures come from the same Census survey with the same definitions. Shanghai publishes disposable income in yuan under different definitions, so a direct comparison would mislead. [Section 4](#4-what-real-cities-tell-us-about-prosperity) sets out both.",
    },
    {
      q: "Did solar power really become 90% cheaper?",
      a: "The cost of generating electricity from new utility-scale solar fell from $0.417 to $0.043 per kWh between 2010 and 2024, according to IRENA. Household bills did not fall as much, because transmission, storage, taxes and financing also shape the price. See [section 9](#9-abundance-through-technology-the-evidence-from-solar-energy).",
    },
    {
      q: "Is the six-part framework a proven economic theory?",
      a: "No. It is a proposed way to evaluate progress, drawing on existing research into productivity, inclusive growth and human development, and it has not been independently tested. [Section 12](#12-towards-a-human-centred-abundance-economy) lists the six objectives.",
    },
    {
      q: "What can a small business take from this?",
      a: "Judge technology by the results it creates for customers, not only by the cost it removes. For a local service business that usually means a fast website, honest search visibility and advertising measured against real enquiries. The [Growth Check](/tools/growth-check) is a free place to start, the [case studies](/case-studies) show the approach in practice, and [about us](/about) explains who we are.",
    },
  ],
};
