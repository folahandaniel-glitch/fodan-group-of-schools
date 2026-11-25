import type { TermPlan } from "../types";

/** SS3 Government — original FODAN content following the national senior secondary curriculum. */
export const ss3core: TermPlan[] = [
  {
    classCode: "SS3",
    term: 1,
    topics: [
      {
        week: 1,
        title: "The 1963 Republican Constitution and the First Republic",
        subtopics: ["Features of the 1963 Republican Constitution", "Differences between the 1960 and 1963 constitutions", "Working of the First Republic", "Reasons for the collapse of the First Republic"],
        objectives: ["State the features of the 1963 Republican Constitution", "Compare the 1960 and 1963 constitutions", "Describe the institutions of the First Republic", "Explain why the First Republic collapsed"],
        lesson: {
          title: "Nigeria Becomes a Republic",
          summary: "Describe the 1963 constitution and explain the fall of the First Republic.",
          minutes: 40,
          notes: `## The 1963 Republican Constitution
It came into force on **1 October 1963**, after an all-party conference in Lagos. It was the first constitution made entirely by Nigerians and enacted by the Nigerian Parliament.

### Features
- Nigeria became a **republic** within the Commonwealth
- the **Queen ceased to be head of state**; a **President** replaced the Governor-General — **Dr Nnamdi Azikiwe** was the first President
- the President was a **ceremonial** head of state, **elected by a joint sitting of Parliament** for five years
- the **Prime Minister** (Sir Abubakar Tafawa Balewa) remained head of government — the **parliamentary system** continued
- the **Supreme Court** became the **final court of appeal**; appeals to the Privy Council were abolished
- the **Judicial Service Commission was abolished** — judges were now appointed on the advice of the Prime Minister
- **fundamental human rights** remained entrenched
- a **federal** structure — **four regions** after the creation of the **Mid-West Region** in August 1963
- a **bicameral** Parliament — Senate and House of Representatives
- emergency powers of the federal government were retained
- provisions for creating new regions and altering boundaries

## 1960 and 1963 compared
| | 1960 (Independence) | 1963 (Republican) |
|---|---|---|
| head of state | the Queen, through a Governor-General | an elected President |
| final appeal | Privy Council in London | Supreme Court of Nigeria |
| enacted by | British Parliament (Order-in-Council) | Nigerian Parliament |
| status | a dominion (monarchy) | a republic |
| judges | Judicial Service Commission | on the Prime Minister's advice |
| regions | three | four |
Both kept the parliamentary system, federalism, a bicameral legislature and entrenched rights.

### Merits of the 1963 constitution
it completed Nigeria's sovereignty; a Nigerian head of state; a home-made constitution; final judicial authority within Nigeria.
### Demerits
the President had no real power, causing friction with the Prime Minister; abolition of the Judicial Service Commission exposed judges to political influence; regions remained too strong and unequal; no party had national spread.

## The First Republic (1963–1966)
- **federal government** — NPC–NCNC coalition under Balewa; later the Nigerian National Alliance
- **regional governments** — Northern Region: NPC under **Sir Ahmadu Bello**; Western Region: Action Group, then the NNDP of **S. L. Akintola**; Eastern Region: NCNC under **Dr Michael Okpara**; Mid-West: NCNC under **Dennis Osadebay**
- the opposition leader at the centre was **Chief Obafemi Awolowo**

## Reasons for the collapse of the First Republic
- the **Action Group crisis (1962)** — the split between Awolowo and Akintola, the declaration of a state of emergency in the West and the treason trial of Awolowo
- the **census controversies of 1962 and 1963**
- the **1964 federal election crisis** — boycotts and a deadlock between the President and the Prime Minister
- the **Western Region election of 1965** — massive rigging and violence ("Operation Wetie")
- **regionalism and ethnic politics** — each major party was based on one region
- the **structural imbalance** of the federation — the North was larger than the other regions combined
- **corruption** and nepotism among politicians
- weak opposition and intolerance; carpet-crossing
- the conflict between the ceremonial President and the Prime Minister
- **the military coup of 15 January 1966**, which ended the Republic

## Achievements of the First Republic
establishment of universities at Nsukka, Zaria, Ife and Lagos; development plans; the creation of the Mid-West by constitutional means; an active role in the founding of the Organisation of African Unity.`,
          examples: `**Example 1.** Who became the first President of Nigeria in 1963? *Answer:* **Dr Nnamdi Azikiwe**.

**Example 2.** State two changes made by the 1963 constitution. *Answer:* A **President replaced the Queen** as head of state, and the **Supreme Court became the final court of appeal**.

**Example 3.** Give two causes of the collapse of the First Republic. *Answer:* The **Western Region election crisis of 1965** and the **census crisis**.`,
        },
        questions: [
          ["E", "The first President of Nigeria under the 1963 Republican Constitution was", "Nnamdi Azikiwe", "Tafawa Balewa", "Shehu Shagari", "Aguiyi-Ironsi", "He had been Governor-General."],
          ["E", "The 1963 Republican Constitution retained the", "parliamentary system of government", "presidential system", "unitary system", "military council", "The Prime Minister remained head of government."],
          ["E", "The region created in Nigeria in 1963 was the", "Mid-West Region", "Northern Region", "Eastern Region", "Western Region", "It was carved out of the Western Region."],
          ["M", "Under the 1963 constitution, the final court of appeal for Nigeria became the", "Supreme Court", "Privy Council", "Federal High Court", "Court of Appeal", "Appeals to London were abolished."],
          ["M", "The President under the 1963 constitution was elected by", "a joint sitting of Parliament", "the whole electorate", "the regional premiers", "the Privy Council", "He was a ceremonial head of state."],
          ["M", "A difference between the 1960 and 1963 constitutions is that the 1963 constitution", "replaced the Queen with a President as head of state", "introduced the presidential system", "abolished the regions", "created the office of Prime Minister", "Nigeria ceased to be a monarchy."],
          ["M", "The Premier of the Northern Region in the First Republic was", "Ahmadu Bello", "Michael Okpara", "S. L. Akintola", "Dennis Osadebay", "He led the Northern People's Congress."],
          ["H", "The 1963 constitution weakened the independence of the judiciary by", "abolishing the Judicial Service Commission", "abolishing the Supreme Court", "creating election tribunals", "introducing Sharia courts", "Judges were then appointed on the Prime Minister's advice."],
          ["H", "The immediate event that ended Nigeria's First Republic was the", "military coup of 15 January 1966", "civil war of 1967", "census of 1963", "creation of twelve states", "Soldiers overthrew the civilian government."],
          ["H", "A structural problem of Nigerian federalism in the First Republic was that", "one region was larger than all the others combined", "there were too many states", "the regions had no powers", "there was no federal legislature", "This bred fear of domination."],
        ],
      },
      {
        week: 2,
        title: "The 1979, 1989 and 1999 constitutions",
        subtopics: ["The making and features of the 1979 Constitution", "The 1989 Constitution and the aborted Third Republic", "Features of the 1999 Constitution", "Comparison of the constitutions"],
        objectives: ["Describe how the 1979 Constitution was made and its features", "Outline the 1989 Constitution and the transition that failed", "State the features of the 1999 Constitution", "Compare the presidential constitutions with the earlier parliamentary ones"],
        lesson: {
          title: "The Presidential Constitutions",
          summary: "Describe the 1979, 1989 and 1999 constitutions of Nigeria.",
          minutes: 40,
          notes: `## The 1979 Constitution
### How it was made
- **1975** — General Murtala Mohammed set up a **Constitution Drafting Committee** of 50 members (49 served — the "49 wise men"), chaired by **Chief F. R. A. Williams**
- **1977–78** — a **Constituent Assembly**, chaired by **Justice Udo Udoma**, debated the draft
- the Supreme Military Council made amendments and promulgated it by decree; it took effect on **1 October 1979**

### Features
- a **presidential system** — an **executive President**, head of state and government, **directly elected** for four years, with a maximum of two terms
- **separation of powers** with checks and balances
- a **federal** structure of **19 states**
- a **bicameral National Assembly** — Senate (five senators per state) and House of Representatives
- a **unicameral** House of Assembly in each state, with an executive **Governor**
- **supremacy of the constitution**
- **fundamental human rights**, and **Fundamental Objectives and Directive Principles of State Policy**
- the **federal character** principle in appointments
- to win, a presidential candidate needed the highest vote and **one-quarter of the votes in two-thirds of the states**
- political parties had to be **national** in outlook and registered by FEDECO
- a Code of Conduct for public officers; a Public Complaints Commission
- local government recognised as the third tier

### The Second Republic (1979–1983)
**Alhaji Shehu Shagari** of the **NPN** was President. The registered parties were the **NPN, UPN, NPP, GNPP and PRP**, with the NAP added in 1983. It ended with the coup of **31 December 1983**.
**Reasons for its fall:** rigging of the 1983 elections; corruption and waste; economic decline; inter-party conflict; violence.

## The 1989 Constitution
Produced under General **Ibrahim Babangida** after a Political Bureau, a Constitution Review Committee and a Constituent Assembly.
### Features
- a presidential system, like 1979
- a **two-party system** — the government created the **Social Democratic Party (SDP)** and the **National Republican Convention (NRC)**
- state creation — 21 states (1987), then 30 (1991)
- minimum age and education qualifications; a ban on certain old politicians
### The aborted Third Republic
Governors and legislators were elected and took office (1992), but the **presidential election of 12 June 1993**, widely believed to have been won by **Chief M. K. O. Abiola**, was **annulled**. An **Interim National Government** under **Chief Ernest Shonekan** followed, and was removed by General **Sani Abacha** in November 1993. The 1989 constitution never came fully into force.

## The 1999 Constitution
Promulgated under General **Abdulsalami Abubakar**; in force from **29 May 1999**, when **Chief Olusegun Obasanjo** was sworn in — the start of the **Fourth Republic**.
### Features
- **presidential** system; executive President — four-year term, maximum two terms
- **federalism** — **36 states**, the **Federal Capital Territory (Abuja)** and **774 local governments**
- **supremacy of the constitution** (section 1)
- **bicameral National Assembly** — Senate (109) and House of Representatives (360)
- **separation of powers** — legislative (section 4), executive (section 5) and judicial (section 6) powers
- **fundamental rights** (Chapter IV) and **Fundamental Objectives** (Chapter II — not enforceable in court)
- **federal character**; a **multi-party** system
- an **independent judiciary** — the National Judicial Council
- **INEC**, the Code of Conduct Bureau and Tribunal, the Revenue Mobilisation Allocation and Fiscal Commission, the Federal Character Commission
- **exclusive and concurrent** legislative lists
- a **rigid** amendment procedure
- **immunity** for the President, Vice-President, governors and deputy governors while in office
- **13 % derivation** for mineral-producing states

### Criticisms
it was made by the military without a constituent assembly — yet opens with "We the people"; over-concentration of powers at the centre; a long exclusive list; a single federal police force; high cost of government; the immunity clause.

## Comparison
| | 1960 / 1963 | 1979 / 1999 |
|---|---|---|
| system | parliamentary | presidential |
| executive | dual — ceremonial head and Prime Minister | single executive President |
| ministers | members of Parliament | not legislators |
| supremacy | Parliament (largely) | the constitution |
| units | 3–4 regions | 19 states (1979); 36 states (1999) |
| removal | vote of no confidence | impeachment |`,
          examples: `**Example 1.** Who chaired the Constitution Drafting Committee of 1975? *Answer:* **Chief F. R. A. (Rotimi) Williams**.

**Example 2.** Which two parties existed under the 1989 constitution? *Answer:* The **SDP** and the **NRC**.

**Example 3.** When did the 1999 Constitution come into force? *Answer:* On **29 May 1999**.`,
        },
        questions: [
          ["E", "The presidential system of government was first introduced in Nigeria by the", "1979 Constitution", "1960 Constitution", "1963 Constitution", "1954 Constitution", "It began the Second Republic."],
          ["E", "The President of Nigeria in the Second Republic was", "Shehu Shagari", "Olusegun Obasanjo", "Nnamdi Azikiwe", "Ernest Shonekan", "He was elected on the platform of the NPN."],
          ["E", "The 1999 Constitution provides for", "36 states and the Federal Capital Territory", "19 states", "12 states", "four regions", "There are also 774 local governments."],
          ["M", "The Constitution Drafting Committee that produced the draft of the 1979 Constitution was chaired by", "F. R. A. Williams", "Udo Udoma", "Humphrey Nwosu", "Teslim Elias", "It was set up in 1975."],
          ["M", "The Constituent Assembly of 1977–78 was chaired by", "Justice Udo Udoma", "Chief Rotimi Williams", "Justice Niki Tobi", "Chief Obafemi Awolowo", "It debated the draft constitution."],
          ["M", "The Fourth Republic of Nigeria began on", "29 May 1999", "1 October 1979", "12 June 1993", "1 October 1963", "Olusegun Obasanjo was sworn in as President."],
          ["M", "Which of the following parties contested in Nigeria's Second Republic?", "Unity Party of Nigeria", "Action Group", "Social Democratic Party", "Northern People's Congress", "It was led by Obafemi Awolowo."],
          ["H", "The presidential election annulled by the military government was held on", "12 June 1993", "29 May 1999", "31 December 1983", "15 January 1966", "It was to usher in the Third Republic."],
          ["H", "In the 1999 Constitution, the Fundamental Objectives and Directive Principles of State Policy are", "not enforceable in a court of law", "the same as fundamental rights", "part of the exclusive list", "applicable only to states", "They are in Chapter II and guide government policy."],
          ["H", "A common criticism of the 1999 Constitution is that it", "was made by the military without a popularly elected assembly", "introduced the parliamentary system", "has no provision for human rights", "created too few states", "Critics question its claim to speak for 'We the people'."],
        ],
      },
      {
        week: 3,
        title: "Federalism in Nigeria",
        subtopics: ["Origin and structure of Nigerian federalism", "Creation of states", "Revenue allocation", "Problems of Nigerian federalism and federal character"],
        objectives: ["Trace the origin and structure of federalism in Nigeria", "Outline the stages of state creation and the reasons for it", "Explain revenue allocation and the principles used", "Discuss the problems of Nigerian federalism and the federal character principle"],
        lesson: {
          title: "The Nigerian Federation",
          summary: "Trace the growth of Nigerian federalism and discuss state creation, revenue allocation and its problems.",
          minutes: 40,
          notes: `## Origin
- **1914** — amalgamation of North and South
- **1939** — the South was divided into Eastern and Western Provinces by Governor Bourdillon
- **1946** — the Richards Constitution recognised three regions
- **1951** — regions received legislative and executive powers
- **1954** — the Lyttleton Constitution created a **federation**
### Reasons for federalism in Nigeria
ethnic, cultural and religious **diversity**; the **large size** of the country; fear of **domination** — and minority fears; uneven economic and educational development; British policy of separate administration; the wishes of the nationalist leaders; bringing government nearer to the people.

## Structure
- **1954–1963** — three regions (North, West, East)
- **1963–1967** — four regions (Mid-West added)
- since 1967 — **states**
- three tiers — federal, state and local governments

## Creation of states
| Year | Number | Government |
|---|---|---|
| 1963 | 4 regions | Balewa (by plebiscite) |
| **1967** | **12 states** | Gen. **Yakubu Gowon** |
| **1976** | **19 states** | Gen. **Murtala Mohammed** (Irikefe Panel) |
| 1987 | 21 states | Gen. Ibrahim Babangida |
| 1991 | 30 states | Gen. Ibrahim Babangida |
| **1996** | **36 states** | Gen. **Sani Abacha** |
### Reasons for creating states
to allay the **fears of minorities**; to correct the **structural imbalance** and weaken the regions; to bring government closer to the people; to spread development; (in 1967) to undermine the secession of the East.
### Problems of state creation
high cost of administration; endless demands for more; boundary disputes; many states are not economically viable and depend on federal allocations; new minorities emerge.
Under the 1999 constitution, creating a state requires two-thirds majorities in the National Assembly, in the affected state and local councils, a referendum in the area and approval by a majority of the states — no state has been created by civilians since 1963.

## Revenue allocation
The **sharing of centrally collected revenue among the federal, state and local governments** and among the states.
### Commissions
Phillipson (1946); Hicks–Phillipson (1951); Chick (1953); **Raisman (1958)**; Binns (1964); Dina (1968); **Aboyade (1977)**; **Okigbo (1980)**; the National Revenue Mobilisation, Allocation and Fiscal Commission (1988) — now the **Revenue Mobilisation Allocation and Fiscal Commission (RMAFC)**.
### Principles
- **derivation** — revenue returns to the area it came from
- **need**
- **population**
- **equality of states**
- **landmass and terrain**
- **internal revenue effort**
- national interest; even development; social development factors
### The Federation Account
Federally collected revenue is paid into it and shared monthly: about **52.68 %** to the federal government, **26.72 %** to the states and **20.60 %** to local governments, after setting aside **13 % derivation** for oil-producing states.
### Problems
no formula satisfies everyone; over-dependence on oil; disputes over derivation and "resource control"; unreliable population figures; states' weak internal revenue.

## Problems of Nigerian federalism
- **revenue allocation** disputes
- the **minority question** and agitation for states
- **ethnicity, religion and sectionalism**
- **census** controversies
- the **threat of secession** — the civil war (1967–70)
- **over-centralisation** — military rule concentrated power at the centre
- uneven development
- inter-governmental conflicts — over local governments, policing and land
- boundary disputes; the indigene–settler question
- leadership and corruption

## Federal character
The principle that **appointments and the distribution of government posts and projects should reflect the diversity of the country**, so that no state or ethnic group dominates. It was introduced in the 1979 constitution and is enforced by the **Federal Character Commission**. The **quota system** applies it to admissions and recruitment.
- **merits**: promotes unity, a sense of belonging and fair representation
- **demerits**: may sacrifice merit; encourages mediocrity and statism

## Measures to promote national unity
the National Youth Service Corps (1973); unity schools; state creation; federal character; the move of the capital to Abuja; national symbols.`,
          examples: `**Example 1.** Who created twelve states in Nigeria, and when? *Answer:* **General Yakubu Gowon**, in **1967**.

**Example 2.** Explain the derivation principle. *Answer:* Revenue is shared so that **a portion goes back to the area from which it was derived**.

**Example 3.** What is federal character? *Answer:* The principle that **public appointments should reflect the country's diversity**.`,
        },
        questions: [
          ["E", "The twelve-state structure was created in Nigeria in 1967 by", "Yakubu Gowon", "Murtala Mohammed", "Sani Abacha", "Ibrahim Babangida", "It replaced the four regions."],
          ["E", "Nigeria's present structure of 36 states was completed in", "1996", "1976", "1987", "1991", "General Abacha created six more states."],
          ["E", "The sharing of federally collected revenue among the tiers of government is called", "revenue allocation", "budgeting", "taxation", "privatisation", "It is done through the Federation Account."],
          ["M", "The principle of revenue allocation which returns part of the revenue to the area where it was generated is", "derivation", "need", "equality of states", "population", "Oil-producing states receive 13 per cent on this basis."],
          ["M", "The main reason for the creation of states in Nigeria has been to", "allay the fears of minorities", "increase the cost of government", "weaken local governments", "introduce a unitary system", "It also corrected the imbalance among regions."],
          ["M", "The principle that public appointments should reflect the diversity of the country is", "federal character", "derivation", "indigenisation", "commercialisation", "It was introduced in the 1979 Constitution."],
          ["M", "The number of states in Nigeria was raised to nineteen in 1976 by", "Murtala Mohammed", "Yakubu Gowon", "Olusegun Obasanjo", "Shehu Shagari", "The Irikefe Panel had advised on it."],
          ["H", "The body responsible for recommending the revenue allocation formula in Nigeria today is the", "Revenue Mobilisation Allocation and Fiscal Commission", "Federal Character Commission", "National Economic Council", "Central Bank of Nigeria", "It also monitors accruals to the Federation Account."],
          ["H", "A criticism of the federal character principle is that it", "may sacrifice merit for representation", "promotes domination by one group", "abolishes the states", "was introduced by the colonial government", "Less qualified candidates may be preferred."],
          ["H", "Long military rule affected Nigerian federalism mainly by", "concentrating power at the centre", "strengthening the regions", "introducing confederation", "abolishing the federal government", "The military command structure is unitary."],
        ],
      },
      {
        week: 4,
        title: "Political parties and elections in Nigeria",
        subtopics: ["Parties of the First Republic", "Parties of the Second Republic", "Parties of the Third and Fourth Republics", "Features and problems of Nigerian parties"],
        objectives: ["Describe the major parties of the First Republic", "Describe the parties of the Second Republic", "Describe the parties of the aborted Third Republic and the Fourth Republic", "Assess the features and problems of Nigerian political parties"],
        lesson: {
          title: "Parties from 1923 to the Present",
          summary: "Describe the development of political parties in Nigeria and assess their performance.",
          minutes: 40,
          notes: `## Before independence and the First Republic
| Party | Founded | Leaders | Base |
|---|---|---|---|
| NNDP | 1923 | Herbert Macaulay | Lagos |
| NYM | 1936 | Ernest Ikoli, H. O. Davies | national outlook |
| **NCNC** | 1944 | Herbert Macaulay; **Nnamdi Azikiwe**; later Michael Okpara | East (and parts of the West) |
| **AG** | 1951 | **Obafemi Awolowo** | West |
| **NPC** | 1951 | **Ahmadu Bello**; Tafawa Balewa | North |
| NEPU | 1950 | Aminu Kano | radical party in the North |
| UMBC | 1955 | Joseph Tarka | Middle Belt |
### Aims
- **NCNC** — self-government; national unity; later a welfare, socialist-leaning programme
- **AG** — "freedom for all, life more abundant"; free education and health; democratic socialism; federalism
- **NPC** — "One North, one people"; to preserve northern traditions and proceed gradually to self-government
- **NEPU** — emancipation of the *talakawa* (commoners) from the native authority system
### Alliances of 1964
- the **Nigerian National Alliance (NNA)** — NPC and Akintola's NNDP
- the **United Progressive Grand Alliance (UPGA)** — NCNC, AG, NEPU and UMBC

## The Second Republic (1979–1983)
Parties had to be national; FEDECO registered five in 1978.
| Party | Leader |
|---|---|
| **National Party of Nigeria (NPN)** | Shehu Shagari; chairman Adisa Akinloye |
| **Unity Party of Nigeria (UPN)** | Obafemi Awolowo |
| **Nigerian People's Party (NPP)** | Nnamdi Azikiwe |
| **Great Nigeria People's Party (GNPP)** | Waziri Ibrahim — "politics without bitterness" |
| **People's Redemption Party (PRP)** | Aminu Kano |
| Nigeria Advance Party (NAP) — 1983 | Tunji Braithwaite |
The NPN won the presidency in 1979 and 1983; an NPN–NPP accord gave it a working majority at first. The UPN's four cardinal programmes included free education and free health care.

## The aborted Third Republic
Two government-created parties:
- **Social Democratic Party (SDP)** — "a little to the left"; candidate **M. K. O. Abiola**
- **National Republican Convention (NRC)** — "a little to the right"; candidate **Bashir Tofa**
Government built their offices and wrote their manifestos. The 12 June 1993 election was annulled. Under General Abacha five parties were registered (1996) and all adopted him as candidate.

## The Fourth Republic (since 1999)
- 1998–99: the **Peoples Democratic Party (PDP)**, the **All People's Party (APP)** and the **Alliance for Democracy (AD)**
- the PDP governed at the centre from **1999 to 2015** — Presidents Obasanjo, Yar'Adua and Jonathan
- **2013** — the **All Progressives Congress (APC)** was formed by a **merger** of the ACN, CPC, ANPP and part of APGA
- **2015** — the APC's **Muhammadu Buhari** defeated the incumbent President — the first such defeat in Nigeria's history
- many other registered parties exist — APGA, Labour Party, NNPP and others

## Features of Nigerian parties
- in the First Republic — **regional and ethnic** bases; parties formed out of cultural associations
- built round **personalities** rather than ideology
- since 1979 — required by law to have a **national spread**
- weak ideology; similar manifestos
- financed largely by wealthy individuals ("godfathers")

## Problems
- **ethnicity and regionalism**
- **lack of ideology**
- **lack of internal democracy** — imposition of candidates
- **money politics** and godfatherism
- **defections** (carpet-crossing)
- **electoral malpractice** and violence
- intolerance of opposition; winner-takes-all attitude
- weak party discipline; factional crises

## Major elections
1959 (federal); 1964–65; 1979; 1983; 1993 (annulled); 1999; 2003; 2007; 2011; 2015; 2019; 2023.

## Contribution of parties to Nigeria's development
they led the struggle for independence; provided political education and leadership; formed governments; promoted policies such as free primary education in the West (1955).`,
          examples: `**Example 1.** Which parties formed the UPGA in 1964? *Answer:* The **NCNC, AG, NEPU and UMBC**.

**Example 2.** Name the presidential candidates of the SDP and NRC in 1993. *Answer:* **M. K. O. Abiola (SDP)** and **Bashir Tofa (NRC)**.

**Example 3.** Give two problems of political parties in Nigeria. *Answer:* **Ethnic bases** and **lack of internal democracy**.`,
        },
        questions: [
          ["E", "The Northern People's Congress was led by", "Ahmadu Bello", "Aminu Kano", "Joseph Tarka", "Michael Okpara", "He was the Sardauna of Sokoto."],
          ["E", "The National Party of Nigeria was a party of the", "Second Republic", "First Republic", "Third Republic", "Fourth Republic", "It won the 1979 presidential election."],
          ["E", "The party that controlled the federal government of Nigeria from 1999 to 2015 was the", "Peoples Democratic Party", "All Progressives Congress", "Alliance for Democracy", "All People's Party", "It produced three presidents in that period."],
          ["M", "The motto 'One North, one people' belonged to the", "NPC", "NCNC", "AG", "NEPU", "It sought to preserve the unity of the North."],
          ["M", "The Northern Elements Progressive Union was led by", "Aminu Kano", "Ahmadu Bello", "Tafawa Balewa", "Waziri Ibrahim", "It championed the cause of the commoners."],
          ["M", "The leader of the Great Nigeria People's Party, known for 'politics without bitterness', was", "Waziri Ibrahim", "Shehu Shagari", "Aminu Kano", "Tunji Braithwaite", "The party was registered in 1978."],
          ["M", "The presidential candidate of the Social Democratic Party in 1993 was", "M. K. O. Abiola", "Bashir Tofa", "Ernest Shonekan", "Shehu Yar'Adua", "He is widely believed to have won the election."],
          ["H", "The United Progressive Grand Alliance of 1964 was made up of the", "NCNC, AG, NEPU and UMBC", "NPC and NNDP", "NPN and NPP", "SDP and NRC", "It opposed the Nigerian National Alliance."],
          ["H", "The All Progressives Congress was formed in 2013 through", "a merger of several opposition parties", "a split in the Labour Party", "a military decree", "a referendum", "The ACN, CPC and ANPP came together."],
          ["H", "A major weakness of political parties in Nigeria's First Republic was that they", "were based on regions and ethnic groups", "had strong national spread", "were created by the government", "had identical leaders", "Each dominant party controlled one region."],
        ],
      },
      {
        week: 5,
        title: "Military rule in Nigeria",
        subtopics: ["Causes of military intervention", "Military regimes from 1966 to 1999", "Structure of military government", "Achievements and failures of military rule"],
        objectives: ["Explain the causes of military intervention in Nigerian politics", "Outline the military regimes between 1966 and 1999", "Describe the structure of military government", "Assess the achievements and failures of military rule"],
        lesson: {
          title: "The Soldiers in Power",
          summary: "Trace military rule in Nigeria and assess its record.",
          minutes: 40,
          notes: `## Causes of military intervention
- **political crises** — the Action Group crisis, the 1964 election, the 1965 Western election
- **corruption** and misuse of office by politicians
- **electoral malpractice** — rigging and violence
- **tribalism, regionalism and nepotism**
- **census** disputes
- economic mismanagement and hardship
- weak institutions; loss of legitimacy by civilian governments
- politicisation of the army; personal **ambition** of officers
- the "contagious effect" of coups elsewhere in Africa

## The regimes
| Dates | Head | Notes |
|---|---|---|
| Jan–Jul 1966 | Maj.-Gen. **J. T. U. Aguiyi-Ironsi** | after the coup of **15 January 1966** led by Major **Chukwuma Kaduna Nzeogwu**; **Decree No. 34** (May 1966) abolished the regions — the **Unification Decree** |
| 1966–1975 | Gen. **Yakubu Gowon** | counter-coup of **29 July 1966**; restored federalism; **12 states (1967)**; **civil war 1967–70**; "reconciliation, reconstruction and rehabilitation"; NYSC (1973) |
| 1975–1976 | Gen. **Murtala Mohammed** | coup of **29 July 1975**; purge of the public service; **19 states**; decision to move the capital to **Abuja**; transition programme; assassinated **13 February 1976** in the Dimka coup attempt |
| 1976–1979 | Gen. **Olusegun Obasanjo** | local government reform (1976); Land Use Decree (1978); handed over to civilians on **1 October 1979** |
| 1984–1985 | Maj.-Gen. **Muhammadu Buhari** | coup of **31 December 1983**; War Against Indiscipline |
| 1985–1993 | Gen. **Ibrahim Babangida** | coup of **27 August 1985**; styled himself "President"; Structural Adjustment Programme (1986); 21 and 30 states; two-party transition; annulled the 12 June 1993 election; "stepped aside" in August 1993 |
| Aug–Nov 1993 | Chief **Ernest Shonekan** | civilian head of the Interim National Government |
| 1993–1998 | Gen. **Sani Abacha** | took over on **17 November 1993**; 36 states; died **8 June 1998** |
| 1998–1999 | Gen. **Abdulsalami Abubakar** | short transition; handed over on **29 May 1999** |

## The civil war
- the killings of 1966 and the failure of the **Aburi (Ghana) meeting** of January 1967
- **30 May 1967** — Lt-Col. **Odumegwu Ojukwu** declared the Eastern Region the "Republic of **Biafra**"
- the war lasted from **6 July 1967 to 15 January 1970**, ending with "no victor, no vanquished"

## Structure of military government
- the **Supreme Military Council (SMC)** — the highest law- and policy-making body (called the **Armed Forces Ruling Council** under Babangida and the **Provisional Ruling Council** under Abacha and Abubakar)
- the **Federal Executive Council** — military officers and civilian commissioners (ministers) who ran the ministries
- the **National Council of States** — the head of state and the state military governors
- **military governors / administrators** in the states, appointed by and answerable to the head of state
- the judiciary continued, but its powers were limited by **ouster clauses**
- laws: **decrees** (federal) and **edicts** (state)

### Features
suspension of parts of the constitution; fusion of legislative and executive powers; no legislature or parties; centralised, unitary command; rule by force.

## Achievements
- kept Nigeria **united** — won the civil war
- **created states** (12, 19, 21, 30, 36)
- **local government reform** (1976)
- infrastructure — roads, bridges, refineries, ports, universities
- the **National Youth Service Corps**
- the new capital, **Abuja**
- the **indigenisation** decrees (1972, 1977)
- an active foreign policy — support for African liberation; formation of **ECOWAS** (1975)
- the 1979 and 1999 constitutions and handovers to civilians

## Failures
- **violation of human rights** — detention without trial, press bans
- **corruption** on a larger scale
- no rule of law; no accountability
- coups and counter-coups — instability
- **over-centralisation** — damage to federalism
- broken transition promises; the annulment of 12 June
- economic decline and debt
- international isolation — suspension from the Commonwealth (1995) after the execution of **Ken Saro-Wiwa**
- politicised, weakened armed forces

## Why the military should not rule
They are trained for defence, not government; they lack a mandate from the people; their rule suppresses democratic institutions.`,
          examples: `**Example 1.** Who led the first military government in Nigeria? *Answer:* **Major-General J. T. U. Aguiyi-Ironsi**.

**Example 2.** What did Decree No. 34 of 1966 do? *Answer:* It **abolished the regions** and made Nigeria a **unitary** state.

**Example 3.** Give two achievements of military rule. *Answer:* **Creation of states** and the **National Youth Service Corps**.`,
        },
        questions: [
          ["E", "The first military Head of State of Nigeria was", "Aguiyi-Ironsi", "Yakubu Gowon", "Murtala Mohammed", "Muhammadu Buhari", "He came to power in January 1966."],
          ["E", "The first military coup in Nigeria took place on", "15 January 1966", "29 July 1975", "31 December 1983", "13 February 1976", "It ended the First Republic."],
          ["E", "The Nigerian civil war was fought between", "1967 and 1970", "1960 and 1963", "1975 and 1979", "1983 and 1985", "It followed the attempted secession of the East."],
          ["M", "The Unification Decree (No. 34) of 1966, which abolished the regions, was made by", "Aguiyi-Ironsi", "Yakubu Gowon", "Olusegun Obasanjo", "Sani Abacha", "It turned Nigeria into a unitary state."],
          ["M", "The highest policy-making body under the Gowon, Murtala and Obasanjo regimes was the", "Supreme Military Council", "Armed Forces Ruling Council", "Provisional Ruling Council", "Federal Executive Council", "Later regimes renamed it."],
          ["M", "The National Youth Service Corps was established in 1973 by the regime of", "Yakubu Gowon", "Murtala Mohammed", "Ibrahim Babangida", "Muhammadu Buhari", "It was meant to promote national unity after the war."],
          ["M", "The military Head of State who handed over power to a civilian government in 1979 was", "Olusegun Obasanjo", "Yakubu Gowon", "Murtala Mohammed", "Abdulsalami Abubakar", "The Second Republic began on 1 October."],
          ["H", "The Interim National Government of 1993 was headed by", "Ernest Shonekan", "M. K. O. Abiola", "Sani Abacha", "Ibrahim Babangida", "It was removed in November 1993."],
          ["H", "A feature of military rule in Nigeria was the use of ouster clauses, which", "barred the courts from questioning decrees", "allowed free elections", "restored political parties", "strengthened the legislature", "They limited judicial review."],
          ["H", "The ruling body under General Babangida was known as the", "Armed Forces Ruling Council", "Supreme Military Council", "Provisional Ruling Council", "National Defence Council", "It replaced the Supreme Military Council in 1985."],
        ],
      },
    ],
  },
  {
    classCode: "SS3",
    term: 2,
    topics: [
      {
        week: 1,
        title: "Major political crises in Nigeria",
        subtopics: ["The Kano riots of 1953", "The Action Group crisis of 1962", "The census and election crises of 1962 to 1965", "The civil war and later crises"],
        objectives: ["Explain the causes and effects of the Kano riots of 1953", "Describe the Action Group crisis of 1962", "Explain the census crisis and the election crises of 1964 and 1965", "Outline the causes and effects of the civil war and the June 12 crisis"],
        lesson: {
          title: "Crises That Shaped Nigeria",
          summary: "Explain the causes and consequences of Nigeria's major political crises.",
          minutes: 40,
          notes: `## The Kano riots (May 1953)
### Causes
- **Anthony Enahoro's motion** (March 1953) for self-government in 1956, which northern members amended to "as soon as practicable"
- northern leaders were **booed in Lagos** and attacked in the southern press
- an **Action Group tour of the North**, led by **S. L. Akintola**, to campaign for self-government
### Effects
- several days of fighting in Sabon Gari, Kano; many deaths
- the North's **eight-point programme**, proposing a loose union
- the breakdown of the Macpherson Constitution and the **1953 London conference**
- the adoption of **federalism** in 1954

## The Eastern regional crisis (1953)
A dispute within the NCNC between the party leadership and its regional ministers led to the dissolution of the Eastern House of Assembly — another sign that the Macpherson Constitution was unworkable.

## The Action Group crisis (1962)
### Causes
- a personal and ideological split between **Chief Awolowo** (party leader, Leader of Opposition at the centre) and **Chief S. L. Akintola** (Premier of the West)
- disagreement over **democratic socialism** and over whether to join the federal coalition
- control of the party and regional government
### Events
- the party asked the Governor to remove Akintola; the Governor did so
- **fighting in the Western House of Assembly** (May 1962)
- the federal government declared a **state of emergency** and appointed **Dr M. A. Majekodunmi** as Administrator
- the **Coker Commission** inquired into the region's statutory corporations
- Awolowo and others were tried and jailed for **treasonable felony**
- Akintola returned as Premier under a new party
- the **Mid-West Region** was carved out of the West (1963)
### Effects
the Action Group was weakened; bitterness in the West; the emergency powers were seen to be abused.

## The census crisis (1962–63)
Population figures determined **seats in Parliament** and **revenue**. The **1962** count was rejected amid charges of inflation; the **1963** recount gave the North a majority and was rejected by the Eastern government, which lost its case at the Supreme Court. The dispute broke the NPC–NCNC friendship.

## The federal election crisis (1964)
- contest between the **NNA** and the **UPGA**
- complaints of intimidation and obstruction of candidates; the UPGA **boycotted**
- President Azikiwe at first **refused to call** Balewa to form a government — a constitutional deadlock
- a compromise produced a "broad-based" government

## The Western Region election crisis (1965)
The October 1965 election was massively **rigged**; two rival "governments" were declared. Arson and killing followed — "**Operation Wetie**". The breakdown of order led directly to the **coup of January 1966**.

## The civil war (1967–1970)
### Causes
- the **January 1966 coup**, seen as sectional, and the **July 1966 counter-coup**
- the **killings of easterners** in the North and the mass return of refugees
- the failure to implement the **Aburi Accord**
- the creation of **twelve states** (27 May 1967)
- distrust between **Gowon** and **Ojukwu**; control of oil
- the declaration of **Biafra** on 30 May 1967
### Effects
heavy loss of life and property; hunger; destruction in the East; strengthening of the federal centre; the three Rs — reconciliation, reconstruction, rehabilitation; a larger army; lasting grievances.

## The June 12 crisis (1993)
The annulment of the presidential election led to protests, strikes (notably by oil workers), the Interim National Government, the Abacha takeover, the detention of Chief Abiola — who died in custody in July 1998 — and Nigeria's isolation abroad. **12 June** is now Nigeria's **Democracy Day**.

## Other challenges
the Niger Delta agitation over oil and the environment; religious and communal riots; insurgency in the north-east; farmer–herder conflicts; separatist agitations.

## Common causes of crises
ethnic and regional rivalry; struggle for power and resources; weak institutions; rigged elections; intolerance; unreliable census; poor leadership.

## Lessons
the need for free and fair elections, respect for the rule of law, a fair federal structure, tolerance and credible institutions.`,
          examples: `**Example 1.** What immediate events caused the Kano riots of 1953? *Answer:* The **self-government motion** dispute and the **Action Group's tour** of the North.

**Example 2.** Who was appointed Administrator of the Western Region in 1962? *Answer:* **Dr M. A. Majekodunmi**.

**Example 3.** Give two effects of the civil war. *Answer:* **Great loss of life** and the **strengthening of the federal government**.`,
        },
        questions: [
          ["E", "The Kano riots occurred in", "1953", "1962", "1966", "1945", "They followed the self-government motion crisis."],
          ["E", "The Eastern Region was declared the 'Republic of Biafra' by", "Odumegwu Ojukwu", "Yakubu Gowon", "Nnamdi Azikiwe", "Michael Okpara", "The declaration was made on 30 May 1967."],
          ["E", "Nigeria's Democracy Day is now celebrated on", "12 June", "1 October", "29 July", "15 January", "It commemorates the 1993 presidential election."],
          ["M", "The Action Group crisis of 1962 was mainly a conflict between", "Awolowo and Akintola", "Azikiwe and Balewa", "Bello and Aminu Kano", "Gowon and Ojukwu", "The party leader and the Premier of the West disagreed."],
          ["M", "During the 1962 emergency in the Western Region, the Administrator appointed by the federal government was", "M. A. Majekodunmi", "S. L. Akintola", "Remi Fani-Kayode", "Adesoji Aderemi", "He ruled the region for six months."],
          ["M", "The census of 1962–63 caused a crisis mainly because population figures determined", "parliamentary seats and revenue", "the number of courts", "the choice of national anthem", "the location of the capital", "Each region wished to increase its share."],
          ["M", "The meeting held in Ghana in January 1967 to resolve the Nigerian crisis took place at", "Aburi", "Accra", "Kumasi", "Tamale", "Its decisions were interpreted differently by the two sides."],
          ["H", "An effect of the Kano riots of 1953 was the", "adoption of a federal constitution in 1954", "creation of twelve states", "introduction of the presidential system", "abolition of the House of Chiefs", "The Macpherson Constitution had broken down."],
          ["H", "The constitutional deadlock after the 1964 federal election arose because", "the President hesitated to invite the Prime Minister to form a government", "the Supreme Court annulled the election", "the army seized power at once", "the Senate was dissolved", "The UPGA had boycotted the election."],
          ["H", "The 1965 Western Region election contributed to the fall of the First Republic because", "massive rigging led to a breakdown of law and order", "it was won by the army", "it was boycotted by all parties", "it was cancelled by the courts", "The violence was known as Operation Wetie."],
        ],
      },
      {
        week: 2,
        title: "Nigeria's foreign policy",
        subtopics: ["Meaning and objectives of foreign policy", "Principles of Nigeria's foreign policy", "Factors that influence foreign policy", "Nigeria's relations with Africa and the world"],
        objectives: ["Explain foreign policy and state its objectives", "State the principles that guide Nigeria's foreign policy", "Identify the factors that influence foreign policy", "Describe Nigeria's role in Africa and in world affairs"],
        lesson: {
          title: "Nigeria and the World",
          summary: "Explain the objectives, principles and conduct of Nigeria's foreign policy.",
          minutes: 40,
          notes: `## Foreign policy
The **principles, objectives and actions that guide a state in its relations with other states and international organisations**, in pursuit of its **national interest**.

## Objectives of Nigeria's foreign policy
(from the constitution, section 19)
- promotion and protection of the **national interest**
- promotion of **African integration** and support for **African unity**
- promotion of **international co-operation**, peace and mutual respect among nations, and the **elimination of discrimination**
- respect for **international law** and treaty obligations; settlement of disputes by negotiation, mediation, conciliation, arbitration and adjudication
- promotion of a **just world economic order**
Also: defence of sovereignty and territorial integrity; economic development; protection of Nigerians abroad.

## Principles
- **Africa as the centre-piece** — priority to African affairs
- **non-alignment** — not joining either of the Cold War power blocs
- **respect for the sovereignty and territorial integrity** of other states
- **non-interference** in the internal affairs of other states
- **legal equality of all states**
- **peaceful settlement of disputes**
- **multilateralism** — working through international organisations
- commitment to **decolonisation** and the fight against racism
- good neighbourliness

## Factors influencing foreign policy
### Internal
- the **national interest**
- **economic** strength and needs — oil; trade; debt
- **geographical location** — Nigeria's neighbours are French-speaking states
- **population** and size
- the **type of government** and the personality of leaders
- **public opinion**, the press and pressure groups
- **military** strength
- historical and colonial experience; religion and culture
### External
- the foreign policies of other states, especially the great powers
- membership of **international organisations**
- **international law** and public opinion
- alliances and treaties; the world economic situation

## Machinery for foreign policy
the **President**; the **Ministry of Foreign Affairs**; the National Assembly (ratifies treaties, confirms ambassadors); embassies and high commissions; the **Nigerian Institute of International Affairs** (research); the intelligence and defence establishments.

## Nigeria and Africa
- a founding member of the **OAU (1963)** and of the **African Union**
- support for **liberation movements** in Angola, Mozambique, Zimbabwe, Namibia and South Africa; chaired the UN Special Committee Against Apartheid; regarded as a "**frontline state**"
- recognised the MPLA government of Angola (1975); nationalised British Petroleum's assets (1979) over Zimbabwe
- led the formation of **ECOWAS (1975)**
- **peace-keeping** — the Congo (1960), Chad, Liberia and Sierra Leone through **ECOMOG**, Sudan (Darfur)
- the **Technical Aid Corps** (1987) — sends Nigerian professionals to African, Caribbean and Pacific countries
- financial aid and scholarships; sale of oil at concessionary prices
- mediation in disputes; support for NEPAD

## Nigeria and its neighbours
Benin, Niger, Chad and Cameroon. Issues: smuggling; border security; the **Bakassi Peninsula** dispute with Cameroon, decided by the International Court of Justice in 2002; joint bodies — the Lake Chad Basin Commission, the Niger Basin Authority.

## Nigeria and the wider world
- **Britain** — close ties; an Anglo-Nigerian Defence Pact (1960) was abrogated in 1962 after protests
- the **United States** — a major trading partner
- **non-alignment** — member of the Non-Aligned Movement; relations with both East and West
- membership of the **UN, the Commonwealth, OPEC**, the Group of 77
- recent emphasis on **economic diplomacy** and "citizen diplomacy"

## Diplomacy
The **conduct of relations between states by peaceful means**, through envoys.
- **ambassador** — a state's chief envoy to another state
- **high commissioner** — the envoy between Commonwealth countries
- **embassy / high commission**; **consulate** — looks after trade and citizens' welfare
- **diplomatic immunity** — freedom of envoys from the jurisdiction of the host state
- *persona non grata* — an envoy the host declares unacceptable
- **bilateral** (two states) and **multilateral** (many states) relations

## Assessment
Nigeria has been influential in Africa, but critics say its generosity has brought few economic returns and that domestic problems weaken its voice abroad.`,
          examples: `**Example 1.** What is the centre-piece of Nigeria's foreign policy? *Answer:* **Africa**.

**Example 2.** Explain non-alignment. *Answer:* **Not taking sides with either power bloc** in the Cold War.

**Example 3.** Give two ways in which Nigeria has helped other African states. *Answer:* **Peace-keeping** (as in Liberia) and the **Technical Aid Corps**.`,
        },
        questions: [
          ["E", "The principles and actions that guide a state in its relations with other states are its", "foreign policy", "domestic policy", "fiscal policy", "manifesto", "It is pursued in the national interest."],
          ["E", "The centre-piece of Nigeria's foreign policy is", "Africa", "Europe", "Asia", "America", "African affairs are given priority."],
          ["E", "A state's chief diplomatic representative in another Commonwealth country is called", "a high commissioner", "a consul", "an attaché", "a governor-general", "Elsewhere the title is ambassador."],
          ["M", "The policy of not joining either of the Cold War power blocs is", "non-alignment", "isolationism", "imperialism", "neo-colonialism", "Nigeria adopted it at independence."],
          ["M", "The scheme under which Nigeria sends professionals to serve in other developing countries is the", "Technical Aid Corps", "National Youth Service Corps", "Peace Corps", "ECOMOG", "It was established in 1987."],
          ["M", "The research institution that advises on Nigeria's external relations is the", "Nigerian Institute of International Affairs", "National Institute for Policy and Strategic Studies only", "Nigerian Institute of Social and Economic Research", "Institute of Chartered Accountants", "It is based in Lagos."],
          ["M", "Which of the following is an internal factor influencing Nigeria's foreign policy?", "the state of the national economy", "the United Nations Charter", "the policies of the great powers", "international law", "Oil earnings have shaped Nigeria's influence."],
          ["H", "The Anglo-Nigerian Defence Pact was abrogated in 1962 mainly because", "of strong public opposition in Nigeria", "Britain left the Commonwealth", "Nigeria became a republic", "the United Nations ordered it", "Students and the opposition saw it as a threat to sovereignty."],
          ["H", "The dispute between Nigeria and Cameroon decided by the International Court of Justice in 2002 concerned", "the Bakassi Peninsula", "Lake Victoria", "the Sahara", "the River Senegal", "The court ruled in favour of Cameroon."],
          ["H", "Nigeria nationalised the assets of British Petroleum in 1979 in protest against British policy on", "Zimbabwe", "the Falkland Islands", "the European Community", "Hong Kong", "It showed Nigeria's commitment to African liberation."],
        ],
      },
      {
        week: 3,
        title: "The United Nations Organisation",
        subtopics: ["Origin and aims of the United Nations", "Organs of the United Nations", "Specialised agencies", "Achievements, problems and Nigeria's role"],
        objectives: ["State the origin and aims of the United Nations", "Describe the organs of the United Nations and their functions", "Identify the specialised agencies and their work", "Assess the achievements and problems of the UN and Nigeria's role in it"],
        lesson: {
          title: "The UN",
          summary: "Describe the aims, organs, agencies and record of the United Nations.",
          minutes: 40,
          notes: `## Origin
The **League of Nations** (1920) failed to prevent the Second World War. Steps to a new body: the Atlantic Charter (1941); the Dumbarton Oaks and Yalta conferences; and the **San Francisco Conference**, where the **Charter** was signed in June 1945. The United Nations came into being on **24 October 1945** (United Nations Day) with **51** founding members; it now has **193**. Headquarters: **New York**.

## Aims
- to maintain **international peace and security**
- to develop **friendly relations** among nations, based on equal rights and self-determination
- to achieve **international co-operation** in solving economic, social, cultural and humanitarian problems
- to promote respect for **human rights** and fundamental freedoms
- to be a centre for **harmonising** the actions of nations

## Principles
sovereign equality of all members; peaceful settlement of disputes; no threat or use of force; non-interference in domestic matters; fulfilment of Charter obligations in good faith.

## Organs
### General Assembly
All members; **one vote each**. It meets yearly from September. It discusses any matter within the Charter, approves the **budget**, admits members, elects the non-permanent members of the Security Council and (with the Council) appoints the Secretary-General and judges. Important decisions need a **two-thirds majority**. Its resolutions are recommendations.
### Security Council
Primary responsibility for **peace and security**. **15 members**:
- **5 permanent** — the **USA, Russia, Britain, France and China** — each with the power of **veto**
- **10 non-permanent**, elected for **two-year** terms
It investigates disputes, recommends settlement, imposes **sanctions** and authorises **peace-keeping** or military action. Its decisions are binding.
### Economic and Social Council (ECOSOC)
**54 members**, elected for three years. It co-ordinates the economic and social work of the UN and its specialised agencies.
### Trusteeship Council
Supervised **trust territories** towards self-government; it suspended operations in 1994 when Palau, the last, became independent.
### International Court of Justice
The principal judicial organ, at **The Hague** (Netherlands) — the only principal organ not in New York. **15 judges**, elected for nine years. It settles legal disputes between **states** and gives advisory opinions.
### Secretariat
The administrative organ, headed by the **Secretary-General**, appointed by the General Assembly on the recommendation of the Security Council for five years. Holders have included Trygve Lie (the first), Dag Hammarskjöld, U Thant, Boutros Boutros-Ghali, **Kofi Annan** of Ghana, Ban Ki-moon and António Guterres.

## Specialised agencies and bodies
| Agency | Work | Seat |
|---|---|---|
| **WHO** | health | Geneva |
| **UNESCO** | education, science and culture | Paris |
| **FAO** | food and agriculture | Rome |
| **ILO** | labour standards | Geneva |
| **UNICEF** | children's welfare | New York |
| **IMF** | monetary stability; balance-of-payments support | Washington |
| **World Bank (IBRD)** | loans for development | Washington |
| UNHCR | refugees | Geneva |
| UNDP | development programmes | New York |
| WTO | world trade | Geneva |

## Achievements
- no world war since 1945; **peace-keeping** missions (the Congo, Lebanon, Liberia, Sierra Leone)
- **decolonisation** — the 1960 Declaration; trust territories brought to independence
- the **Universal Declaration of Human Rights** (1948)
- campaign against **apartheid**
- humanitarian relief; care of refugees
- health — eradication of smallpox; immunisation
- development assistance; a forum for dialogue; international law

## Problems
- the **veto** — great-power rivalry paralyses the Security Council
- no standing army; dependence on members for troops
- **finance** — unpaid contributions
- inability to enforce decisions on powerful states
- domination by the rich nations; under-representation of Africa among permanent members
- regional conflicts persist; national interest overrides collective action

## Nigeria and the UN
- joined on **7 October 1960** as the **99th member**
- contributed troops to **peace-keeping** from the Congo (1960) onwards
- chaired the Special Committee Against Apartheid
- served several terms as a non-permanent member of the Security Council
- Nigerians have held high offices — Joseph Garba presided over the General Assembly (1989); Amina Mohammed became Deputy Secretary-General
- pays its dues; hosts UN agencies; seeks a permanent seat for Africa
### Benefits to Nigeria
technical and financial aid; health and education programmes; a platform for its foreign policy; loans.`,
          examples: `**Example 1.** Name the five permanent members of the Security Council. *Answer:* **The USA, Russia, Britain, France and China**.

**Example 2.** Where is the International Court of Justice? *Answer:* At **The Hague**, in the Netherlands.

**Example 3.** When did Nigeria join the UN? *Answer:* On **7 October 1960**, as the **99th member**.`,
        },
        questions: [
          ["E", "The United Nations Organisation was established in", "1945", "1919", "1960", "1975", "It came into being on 24 October."],
          ["E", "The headquarters of the United Nations is in", "New York", "Geneva", "London", "Paris", "The Secretariat is located there."],
          ["E", "The organ of the United Nations in which all member states are represented is the", "General Assembly", "Security Council", "Trusteeship Council", "Secretariat", "Each member has one vote."],
          ["M", "The number of permanent members of the UN Security Council is", "five", "ten", "fifteen", "three", "Each has the power of veto."],
          ["M", "The International Court of Justice sits at", "The Hague", "New York", "Vienna", "Rome", "It has fifteen judges."],
          ["M", "The specialised agency of the United Nations concerned with education, science and culture is", "UNESCO", "WHO", "FAO", "ILO", "Its headquarters is in Paris."],
          ["M", "The organisation which the United Nations replaced was the", "League of Nations", "Commonwealth of Nations", "Organisation of African Unity", "European Union", "It failed to prevent the Second World War."],
          ["H", "The power of a permanent member of the Security Council to block a decision is known as", "veto", "sanction", "quorum", "mandate", "One negative vote defeats a substantive resolution."],
          ["H", "Nigeria became a member of the United Nations as its", "99th member", "51st member", "100th member", "75th member", "It joined on 7 October 1960."],
          ["H", "A major weakness of the United Nations is", "the use of the veto by the great powers", "its large membership", "the existence of specialised agencies", "the location of its headquarters", "Rivalry among them can paralyse the Security Council."],
        ],
      },
      {
        week: 4,
        title: "The Commonwealth and the African Union",
        subtopics: ["Origin, structure and aims of the Commonwealth", "The OAU: formation, aims and organs", "The African Union", "Achievements, problems and Nigeria's role"],
        objectives: ["Describe the origin, structure and aims of the Commonwealth", "Describe the formation, aims and organs of the OAU", "Explain the transformation of the OAU into the African Union", "Assess the achievements and problems of both bodies and Nigeria's role"],
        lesson: {
          title: "The Commonwealth, the OAU and the AU",
          summary: "Describe the Commonwealth of Nations and the continental organisation of African states.",
          minutes: 40,
          notes: `## The Commonwealth of Nations
A **voluntary association of independent states, most of them former British territories**, co-operating on the basis of equality.

### Origin
It grew out of the British Empire. The **Statute of Westminster (1931)** recognised the dominions — Canada, Australia, New Zealand, South Africa — as equal and autonomous. After India's independence (1947) and the **London Declaration (1949)**, republics could remain members, and "British" was dropped from the name.

### Features
- the **British monarch is Head of the Commonwealth** — a symbolic role
- voluntary membership; members may withdraw
- no written constitution or binding charter of obligations in the manner of the UN
- **English** as the common language; similar legal, educational and administrative traditions
- envoys between members are **high commissioners**

### Organs
- the **Commonwealth Heads of Government Meeting (CHOGM)** — held every **two years**
- the **Commonwealth Secretariat** in **London**, set up in **1965**, headed by a **Secretary-General** — **Chief Emeka Anyaoku** of Nigeria held the post from **1990 to 2000**
- ministerial meetings; the Commonwealth Foundation; the Commonwealth Fund for Technical Co-operation

### Aims
co-operation and consultation; promotion of **democracy, human rights and the rule of law** (the Harare Declaration, 1991); economic and technical assistance; educational exchange.

### Benefits
scholarships and technical aid; trade links; the **Commonwealth Games**; election observation; a forum for small states.
### Problems
no power to enforce decisions; differences in wealth and interests; British dominance in the past; disputes over Rhodesia and apartheid; members' competing loyalties to other blocs.

### Nigeria and the Commonwealth
Nigeria joined at independence in **1960**. It boycotted the 1978 and 1986 Games over apartheid, was **suspended from 1995 to 1999** after the execution of Ken Saro-Wiwa and others, and hosted **CHOGM in Abuja in 2003**.

## The Organisation of African Unity (OAU)
### Formation
Before 1963 independent African states were divided:
- the **Casablanca group** — Ghana, Guinea, Mali, Egypt, Morocco — wanted immediate **political union**
- the **Monrovia group** — Nigeria, Liberia, Ethiopia and most others — preferred **gradual co-operation** among sovereign states
- the Brazzaville group of French-speaking states joined the Monrovia group
They were reconciled at **Addis Ababa**, where the OAU Charter was signed on **25 May 1963** by 32 states. Emperor **Haile Selassie** of Ethiopia was host; **Kwame Nkrumah** was the leading voice for union.

### Aims
- to promote the **unity and solidarity** of African states
- to defend their **sovereignty, territorial integrity and independence**
- to **eradicate all forms of colonialism** from Africa
- to co-ordinate efforts for a better life for African peoples
- to promote international co-operation, with regard to the UN Charter
### Principles
sovereign equality; non-interference in internal affairs; peaceful settlement of disputes; non-alignment; dedication to the total emancipation of Africa.

### Organs
- the **Assembly of Heads of State and Government** — the supreme organ
- the **Council of Ministers**
- the **General Secretariat** at **Addis Ababa**, under a Secretary-General
- the **Commission of Mediation, Conciliation and Arbitration**
- specialised commissions; the **Liberation Committee** (Dar es Salaam)

### Achievements
support for decolonisation and the end of **apartheid**; mediation in border disputes; a common African voice; the African Development Bank; the Lagos Plan of Action (1980); the African Charter on Human and Peoples' Rights.
### Problems
lack of funds; no standing army; non-interference prevented action against dictators and civil wars; ideological and language divisions; dependence on former colonial powers; members ignored resolutions.

## The African Union (AU)
The OAU was transformed into the AU through the **Sirte Declaration (1999)** and the **Constitutive Act (Lomé, 2000)**; the AU was launched in **Durban, South Africa, in July 2002**. Headquarters: **Addis Ababa**. It has **55** member states.

### Aims
greater **unity and integration**; peace, security and stability; **democracy, good governance and human rights**; sustainable development; a stronger African voice.
### What is new
The AU may **intervene** in a member state in cases of war crimes, genocide and crimes against humanity, and it **suspends governments that take power unconstitutionally**.

### Organs
- the **Assembly** of Heads of State and Government
- the **Executive Council** — foreign ministers
- the **AU Commission** — the secretariat, headed by a Chairperson
- the **Pan-African Parliament** (Midrand, South Africa)
- the **Peace and Security Council**
- the African Court on Human and Peoples' Rights (Arusha)
- the Economic, Social and Cultural Council
- programmes: **NEPAD**; **Agenda 2063**; the African Continental Free Trade Area

## Nigeria's role
A founding member of the OAU and AU; financial contributor; support for liberation; peace-keeping; mediation; a promoter of NEPAD.`,
          examples: `**Example 1.** Who is the Head of the Commonwealth? *Answer:* The **British monarch**.

**Example 2.** When and where was the OAU founded? *Answer:* On **25 May 1963** at **Addis Ababa**.

**Example 3.** State one way the AU differs from the OAU. *Answer:* The AU **may intervene in member states** in grave circumstances and **suspends unconstitutional governments**.`,
        },
        questions: [
          ["E", "The Head of the Commonwealth is", "the British monarch", "the British Prime Minister", "the Secretary-General", "the UN Secretary-General", "The role is symbolic."],
          ["E", "The Organisation of African Unity was founded in", "1963", "1945", "1975", "2002", "The Charter was signed on 25 May."],
          ["E", "The headquarters of the African Union is in", "Addis Ababa", "Abuja", "Nairobi", "Cairo", "It is the capital of Ethiopia."],
          ["M", "The Commonwealth Secretariat is located in", "London", "New Delhi", "Ottawa", "Canberra", "It was established in 1965."],
          ["M", "The Nigerian who served as Secretary-General of the Commonwealth from 1990 to 2000 was", "Emeka Anyaoku", "Joseph Garba", "Ibrahim Gambari", "Adebayo Adedeji", "He was the third holder of the office."],
          ["M", "Before the formation of the OAU, Nigeria belonged to the", "Monrovia group", "Casablanca group", "Warsaw Pact", "Arab League", "It favoured gradual co-operation."],
          ["M", "The supreme organ of the OAU was the", "Assembly of Heads of State and Government", "Council of Ministers", "General Secretariat", "Liberation Committee", "It met once a year."],
          ["H", "The African Union was formally launched in 2002 at", "Durban", "Sirte", "Lomé", "Abuja", "It replaced the OAU."],
          ["H", "Nigeria was suspended from the Commonwealth in 1995 because of", "the execution of Ken Saro-Wiwa and others by the military government", "its refusal to pay dues", "its withdrawal from the Commonwealth Games", "a border war with Cameroon", "The suspension was lifted in 1999."],
          ["H", "A principle of the OAU that limited its effectiveness in dealing with civil wars was", "non-interference in the internal affairs of member states", "sovereign equality", "the eradication of colonialism", "non-alignment", "The African Union modified this principle."],
        ],
      },
      {
        week: 5,
        title: "ECOWAS and OPEC",
        subtopics: ["Formation and aims of ECOWAS", "Organs of ECOWAS", "Achievements and problems of ECOWAS", "OPEC: formation, aims and Nigeria's membership"],
        objectives: ["Describe the formation and aims of ECOWAS", "Identify the organs of ECOWAS and their functions", "Assess the achievements and problems of ECOWAS", "Describe the formation, aims and work of OPEC and Nigeria's role"],
        lesson: {
          title: "Regional and Economic Organisations",
          summary: "Describe ECOWAS and OPEC and Nigeria's part in them.",
          minutes: 40,
          notes: `## The Economic Community of West African States (ECOWAS)
### Formation
Established by the **Treaty of Lagos**, signed on **28 May 1975** by fifteen states, largely through the efforts of General **Yakubu Gowon** of Nigeria and President **Gnassingbé Eyadéma** of Togo. Cape Verde joined in 1977. A **Revised Treaty** was signed in Cotonou in 1993. Headquarters: **Abuja**.

### Membership
The original members included Benin, Burkina Faso, Côte d'Ivoire, The Gambia, Ghana, Guinea, Guinea-Bissau, Liberia, Mali, Mauritania, Niger, Nigeria, Senegal, Sierra Leone and Togo. **Mauritania withdrew in 2000**; **Mali, Burkina Faso and Niger withdrew in January 2025** after military takeovers.

### Aims
- to promote **economic co-operation and integration** leading to an economic union
- to **remove customs duties** and trade barriers among members — a free trade area
- a **common external tariff** — a customs union
- **free movement of persons, goods, services and capital**
- to harmonise agricultural, industrial, transport and monetary policies
- to raise living standards and promote self-reliance
- a **single currency** in the long run
- to promote peace and security in the sub-region

### Organs
- the **Authority of Heads of State and Government** — the supreme organ; the chairmanship rotates
- the **Council of Ministers**
- the **ECOWAS Commission** (the Executive Secretariat until 2007) — headed by a President
- the **Community Parliament** (Abuja)
- the **Community Court of Justice** (Abuja)
- the **ECOWAS Bank for Investment and Development** (Lomé) — formerly the Fund for Co-operation, Compensation and Development
- specialised technical commissions; the West African Health Organisation

### Achievements
- **free movement** — abolition of visas for stays of up to 90 days; the ECOWAS passport and travel certificate
- **ECOMOG** (the ECOWAS Monitoring Group, 1990) — peace-keeping in **Liberia, Sierra Leone**, Guinea-Bissau and Côte d'Ivoire; intervention in The Gambia (2017)
- the Trade Liberalisation Scheme; a common external tariff (2015)
- roads and telecommunications links — the trans-West African highway; the West African Gas Pipeline; a power pool
- protocols on democracy and good governance; sanctions against coups
- co-operation in health, sports and culture

### Problems
- **language and colonial divisions** — English-, French- and Portuguese-speaking blocs; rival bodies such as UEMOA
- **different currencies**; many use the CFA franc tied to France
- similar primary products — little to trade with one another
- **fear of domination** by Nigeria
- **political instability** — coups and conflicts; withdrawal of members
- non-payment of dues; poor implementation of protocols
- poor transport; harassment at borders; smuggling
- dependence on former colonial powers
- loss of customs revenue

### Nigeria's role
host of the headquarters; the largest financial contributor; the backbone of ECOMOG in troops and funds; a large market; leadership in mediation.

## The Organisation of the Petroleum Exporting Countries (OPEC)
### Formation
Founded at the **Baghdad Conference** in **September 1960** by **Iran, Iraq, Kuwait, Saudi Arabia and Venezuela**, in reaction to price cuts by the major oil companies. Headquarters: **Vienna, Austria** (first in Geneva). **Nigeria joined in 1971**.

### Aims
- to **co-ordinate and unify the petroleum policies** of members
- to secure **fair and stable prices** for producers
- an efficient, regular **supply** to consuming nations
- a fair return to those investing in the industry
- to safeguard members' interests against the oil companies

### Organs
- the **Conference** of oil ministers — the supreme authority
- the **Board of Governors**
- the **Secretariat**, under a Secretary-General — Nigerians who have held the post include **Rilwanu Lukman** and **Mohammed Barkindo**
- the Economic Commission Board

### How it works
It sets **production quotas** to influence world supply and price.

### Achievements
higher oil revenues for members; greater national control of oil resources; bargaining strength against oil companies; the OPEC Fund for International Development, which aids poor countries.
### Problems
members exceed their **quotas**; competition from non-OPEC producers; political rivalry and wars among members; fluctuating demand; the shift to alternative energy; members' differing needs.

### Benefits to Nigeria
higher and steadier oil income; a voice in world oil affairs; technical information — though quotas sometimes restrict output.`,
          examples: `**Example 1.** By which treaty was ECOWAS established? *Answer:* The **Treaty of Lagos**, signed on **28 May 1975**.

**Example 2.** Name the five founding members of OPEC. *Answer:* **Iran, Iraq, Kuwait, Saudi Arabia and Venezuela**.

**Example 3.** Give two problems facing ECOWAS. *Answer:* **Language and colonial divisions** and **different currencies**.`,
        },
        questions: [
          ["E", "ECOWAS was established in", "1975", "1963", "1960", "1945", "The treaty was signed in Lagos on 28 May."],
          ["E", "The headquarters of ECOWAS is in", "Abuja", "Lomé", "Accra", "Dakar", "Nigeria hosts the Commission."],
          ["E", "The headquarters of OPEC is in", "Vienna", "Baghdad", "Riyadh", "Geneva", "It is the capital of Austria."],
          ["M", "The two heads of state most closely associated with the founding of ECOWAS were", "Gowon and Eyadéma", "Nkrumah and Nasser", "Senghor and Houphouët-Boigny", "Balewa and Tubman", "They led Nigeria and Togo."],
          ["M", "The peace-keeping force set up by ECOWAS in 1990 is known as", "ECOMOG", "UNAMSIL", "NATO", "AMISOM", "It first intervened in Liberia."],
          ["M", "Nigeria became a member of OPEC in", "1971", "1960", "1975", "1980", "This was eleven years after OPEC was founded."],
          ["M", "The supreme organ of ECOWAS is the", "Authority of Heads of State and Government", "Council of Ministers", "Community Parliament", "Community Court of Justice", "Its chairmanship rotates among members."],
          ["H", "OPEC influences the world price of crude oil mainly by", "fixing production quotas for its members", "printing a common currency", "owning all the oil companies", "controlling the United Nations", "Reducing supply tends to raise the price."],
          ["H", "A major obstacle to economic integration in West Africa is", "the division between English-speaking and French-speaking states", "the free movement of persons", "the existence of a community court", "the abolition of visas", "Different currencies and loyalties follow from it."],
          ["H", "Which of the following was a founding member of OPEC?", "Venezuela", "Nigeria", "Libya", "Algeria", "The others were Iran, Iraq, Kuwait and Saudi Arabia."],
        ],
      },
    ],
  },
  {
    classCode: "SS3",
    term: 3,
    topics: [
      {
        week: 1,
        title: "Contemporary issues in Nigerian government",
        subtopics: ["Corruption and anti-corruption agencies", "Public accountability institutions", "Democratic governance and civil society", "Globalisation and Nigeria"],
        objectives: ["Explain the causes and effects of corruption and the agencies that fight it", "Describe the institutions that promote public accountability", "Explain the pillars of democratic governance and the role of civil society", "Discuss the effects of globalisation on Nigeria"],
        lesson: {
          title: "Governance Today",
          summary: "Discuss corruption, accountability, democratic governance and globalisation in Nigeria.",
          minutes: 40,
          notes: `## Corruption
The **abuse of public office or entrusted power for private gain**.
### Forms
bribery; embezzlement; inflation of contracts; nepotism and favouritism; electoral fraud; extortion; money laundering; "ghost workers".
### Causes
greed; poverty and low pay; weak institutions and poor enforcement; societal pressure and worship of wealth; lack of transparency; weak punishment; the high cost of politics.
### Effects
poor infrastructure and services; poverty and unemployment; loss of public trust; discouragement of investment; a bad image abroad; insecurity; unfair elections.

### Anti-corruption agencies
- the **Independent Corrupt Practices and Other Related Offences Commission (ICPC)** — set up in **2000**; investigates and prosecutes corruption in the public service and educates the public
- the **Economic and Financial Crimes Commission (EFCC)** — set up in **2003**; fights advance-fee fraud, money laundering and other financial crimes
- the **Code of Conduct Bureau** — receives and verifies **declarations of assets** by public officers; the **Code of Conduct Tribunal** tries breaches
- the Nigerian Financial Intelligence Unit
### Other measures
the Public Procurement Act (due process in contracts); the Treasury Single Account; the Freedom of Information Act (2011); whistle-blowing; the Fiscal Responsibility Act.

## Public accountability
The duty of office-holders to **answer for their actions and for the use of public resources**.
### Institutions
- the **legislature** — oversight; the **Public Accounts Committee**
- the **Auditor-General** — audits government accounts and reports to the legislature
- the **Public Complaints Commission** — the ombudsman; established in **1975**; it investigates citizens' complaints of administrative injustice
- the **courts**
- the **Code of Conduct Bureau**
- a **free press** and civil society
- **elections** — the ultimate sanction

### The Code of Conduct for public officers
A public officer must not: put himself in a position of **conflict of interest**; hold two paid public offices; operate **foreign bank accounts**; accept gifts for official acts; and must **declare assets** on taking and leaving office.

## Democratic governance
### Pillars
the rule of law; free, fair and periodic elections; respect for human rights; separation of powers; a free press; an independent judiciary; accountability and transparency; tolerance of opposition; active citizen participation.
### Good governance
Governance that is **participatory, accountable, transparent, responsive, equitable and law-abiding**.

### Civil society
**Voluntary organisations independent of government** — non-governmental organisations, professional bodies, labour unions, faith-based and community groups, student and human rights organisations.
**Roles:** monitoring elections; civic education; defending rights; exposing abuse; advocacy for reforms; providing services.

### Challenges to democracy in Nigeria
electoral malpractice and violence; money politics; insecurity; poverty and illiteracy; weak party systems; ethnic and religious divisions; disregard for court orders; apathy.

## National issues
- **the national question** — how diverse groups should live together fairly: calls for **restructuring**, true federalism, resource control and state police
- **security** — insurgency, banditry, kidnapping, communal conflicts
- **gender** — the under-representation of women in government; the demand for affirmative action
- **youth participation** — the "Not Too Young To Run" amendment (2018) lowered the age for elective offices
- **census and identity** — the need for reliable data
- **local government autonomy**

## Globalisation
The **growing interconnection of the world's countries** through trade, finance, technology, communication and culture.
### Effects on Nigeria
- **positive**: access to markets, investment, technology and information; spread of democratic and human-rights norms; diaspora remittances
- **negative**: weak local industries facing imports; dependence and debt; cultural erosion; brain drain; exposure to world economic shocks; reduced policy freedom under conditions set by lenders

## Neo-colonialism
The continued **indirect control** of independent states by foreign powers through economic, financial and cultural means.

## Millennium and Sustainable Development Goals
United Nations targets — the SDGs (2015–2030) include ending poverty and hunger, quality education, gender equality, and peace, justice and strong institutions.`,
          examples: `**Example 1.** Name two anti-corruption agencies in Nigeria. *Answer:* The **ICPC** and the **EFCC**.

**Example 2.** What does the Code of Conduct Bureau do? *Answer:* It **receives and verifies asset declarations** of public officers.

**Example 3.** Give two roles of civil society. *Answer:* **Monitoring elections** and **defending human rights**.`,
        },
        questions: [
          ["E", "The abuse of public office for private gain is", "corruption", "accountability", "transparency", "patriotism", "Bribery and embezzlement are forms of it."],
          ["E", "The agency established in 2003 to fight financial crimes in Nigeria is the", "EFCC", "INEC", "NYSC", "FRSC", "It deals with fraud and money laundering."],
          ["E", "The growing interconnection of countries through trade, technology and communication is", "globalisation", "federalism", "nationalism", "regionalism", "The world becomes a 'global village'."],
          ["M", "The body that receives declarations of assets from public officers in Nigeria is the", "Code of Conduct Bureau", "Public Complaints Commission", "Federal Character Commission", "National Judicial Council", "Breaches are tried by the Code of Conduct Tribunal."],
          ["M", "The official who audits government accounts and reports to the legislature is the", "Auditor-General", "Accountant-General", "Attorney-General", "Head of Service", "His report goes to the Public Accounts Committee."],
          ["M", "Non-governmental organisations, labour unions and professional bodies independent of the state make up", "civil society", "the executive", "the electoral college", "the bureaucracy", "They monitor government and defend rights."],
          ["M", "The Public Complaints Commission in Nigeria was established in", "1975", "1960", "1999", "2003", "It serves as the ombudsman."],
          ["H", "Under the Code of Conduct, a public officer in Nigeria is forbidden to", "maintain a foreign bank account", "vote in elections", "own a house", "belong to a religious body", "The rule guards against concealment of illicit wealth."],
          ["H", "The indirect control of an independent state by foreign powers through economic means is", "neo-colonialism", "indirect rule", "assimilation", "non-alignment", "Political independence is not matched by economic independence."],
          ["H", "A negative effect of globalisation on a developing country such as Nigeria is", "the weakening of local industries by cheap imports", "access to modern technology", "the inflow of remittances", "the spread of information", "Infant industries cannot easily compete."],
        ],
      },
      {
        week: 2,
        title: "WAEC revision: concepts, ideologies and systems of government",
        subtopics: ["Basic concepts revisited", "Ideologies and forms of government", "Constitutions and constitutional principles", "Answering essay questions"],
        objectives: ["Recall the basic concepts of government", "Compare ideologies and systems of government", "Apply constitutional principles to given situations", "Plan and write well-organised essay answers"],
        lesson: {
          title: "Revision 1 — Concepts and Systems",
          summary: "Revise basic concepts, ideologies, systems of government and constitutional principles.",
          minutes: 40,
          notes: `## Basic concepts — quick recall
| Concept | Key idea |
|---|---|
| **power** | ability to compel obedience |
| **authority** | the recognised right to command |
| **legitimacy** | acceptance of the right to rule |
| **sovereignty** | supreme power of the state — Jean Bodin |
| **state** | population, territory, government, sovereignty |
| **nation** | people of common descent, language and culture |
| **democracy** | rule by the people — Lincoln |
| **political culture** | attitudes to the political system |
| **political socialisation** | how political values are learnt |

## Thinkers to remember
| Thinker | Idea |
|---|---|
| Jean Bodin | sovereignty |
| **Montesquieu** | separation of powers |
| **A. V. Dicey** | the rule of law |
| Abraham Lincoln | democracy |
| Max Weber | types of authority |
| Karl Marx | socialism and communism |
| Adam Smith | capitalism |
| Aristotle | classification of governments |
| Thomas Hobbes, John Locke, Jean-Jacques Rousseau | the **social contract** — government rests on an agreement among the governed |

## Systems compared
- **unitary** — one centre; flexible constitution; Britain
- **federal** — powers divided; rigid, written constitution; Nigeria, the USA
- **confederal** — sovereign states; weak centre; right to secede
- **presidential** — single executive; separation of powers; fixed term; impeachment
- **parliamentary** — dual executive; fusion; collective responsibility; vote of no confidence
- **monarchy** (absolute or constitutional) and **republic**
- **military** — decrees; suspended constitution; no parties

## Ideologies
communalism → feudalism → capitalism → socialism → communism; fascism and totalitarianism as extreme authoritarian forms.

## Constitutional principles
- **rule of law** — supremacy of law, equality before the law, individual rights
- **separation of powers** and **checks and balances**
- **constitutionalism** — limited government
- **delegated legislation** — reasons, dangers, control
- **fundamental human rights** — types, limits, safeguards
- **centralisation** — power concentrated at the centre
- **decentralisation** — power spread to lower bodies, by
  - **devolution** — transfer of power to elected local bodies, with autonomy
  - **deconcentration** — transfer of duties to field officers of the central government, who remain under its control

### Centralisation and decentralisation
| Centralisation | Decentralisation |
|---|---|
| uniform policies; strong centre | local needs met; participation |
| quick decisions in emergencies | lessens the centre's burden |
| risks dictatorship and neglect of localities | risks duplication and uneven standards |

## Organs
- **legislature** — unicameral and bicameral; functions; stages of a bill
- **executive** — types; functions; growth of its powers
- **judiciary** — functions; independence and how it is secured

## Typical areas of confusion
- **authority** is not mere power — it is power with legitimacy
- a **state** is not a government, and a **nation** is not a state
- **federal ≠ confederal** — the units in a confederation are sovereign
- **referendum** — an issue; **plebiscite** — political status
- **rigid ≠ written** — the terms describe different things
- **head of state** and **head of government** are the same person only in a presidential system
- **impeachment** belongs to the presidential system; the **vote of no confidence** to the parliamentary system

## Examination technique
### Objective paper
Read every option; eliminate the clearly wrong ones; watch for "not" and "except"; do not leave blanks.
### Essay paper
- answer the required number from **each section** — elements of government, and political and constitutional developments in West Africa and international relations
- read the **command word** — *define, state, list, outline, explain, highlight, discuss, distinguish, compare*
- give a clear **definition** first where one is called for
- make the **number of points asked for**, each as a separate, explained paragraph
- use **examples**, especially Nigerian and West African ones
- share time equally among the questions; plan before writing
- a point that is merely listed earns less than one that is explained`,
          examples: `**Example 1.** Distinguish devolution from deconcentration. *Answer:* **Devolution** transfers power to **autonomous elected local bodies**; **deconcentration** passes duties to **field officers who remain under central control**.

**Example 2.** Which thinkers are associated with the social contract? *Answer:* **Hobbes, Locke and Rousseau**.

**Example 3.** A question says "Highlight five features of a federal system." How should you answer? *Answer:* State **five separate features**, each **briefly explained** with an example.`,
        },
        questions: [
          ["E", "The transfer of powers from the central government to elected local bodies with some autonomy is", "devolution", "centralisation", "nationalisation", "fusion", "It is a form of decentralisation."],
          ["E", "The theory that government arises from an agreement among the people is the", "social contract theory", "divine right theory", "force theory", "evolutionary theory", "Hobbes, Locke and Rousseau wrote on it."],
          ["E", "The concentration of governmental powers in a single central authority is", "centralisation", "devolution", "federalism", "deconcentration", "It is typical of unitary states."],
          ["M", "Which of the following pairs is correctly matched?", "Dicey — rule of law", "Montesquieu — sovereignty", "Bodin — separation of powers", "Lincoln — communism", "Dicey set out its three principles in 1885."],
          ["M", "The transfer of administrative duties to field officers who remain under central control is", "deconcentration", "devolution", "confederation", "privatisation", "No real autonomy is given."],
          ["M", "An advantage of decentralisation is that it", "allows local needs to be met and encourages participation", "ensures uniform policies everywhere", "concentrates power in one hand", "abolishes local authorities", "Decisions are taken closer to the people."],
          ["M", "The thinker who classified governments according to the number of rulers and their aims was", "Aristotle", "Max Weber", "Adam Smith", "Jean Bodin", "He distinguished good forms from their perversions."],
          ["H", "Which of the following statements is correct?", "A rigid constitution is one that is difficult to amend", "A rigid constitution must be unwritten", "A flexible constitution cannot be amended", "A written constitution is always flexible", "Rigidity concerns the amendment procedure, not the form."],
          ["H", "A state differs from a nation in that a state", "must possess sovereignty and a government", "is always made up of one ethnic group", "has no territory", "is the same as a political party", "A nation is a people with common culture and descent."],
          ["H", "In an essay question that asks a candidate to 'distinguish between' two concepts, the candidate should", "set out the points of difference between them", "define only one of them", "list their similarities only", "narrate their history", "Each difference should be clearly paired."],
        ],
      },
      {
        week: 3,
        title: "WAEC revision: political processes and public administration",
        subtopics: ["Parties, pressure groups and public opinion", "Elections and electoral systems", "Civil service, public corporations and local government", "Pre-colonial and colonial administration"],
        objectives: ["Recall the features and functions of parties and pressure groups", "Compare electoral systems and the conditions for free elections", "Recall the features and problems of public administration bodies", "Compare pre-colonial systems and colonial policies"],
        lesson: {
          title: "Revision 2 — Processes and Administration",
          summary: "Revise political processes, public administration and pre-colonial and colonial government.",
          minutes: 40,
          notes: `## Political parties
- **aim** — to win and control government
- **types** — elite, mass, ideological, broker, charismatic, religious
- **functions** — political education; recruitment of leaders; interest aggregation; forming government; opposition; unity
- **systems** — one-party, two-party, multi-party; each with merits and demerits

## Pressure groups
- **aim** — to influence, not control
- **types** — economic, professional, promotional, religious, institutional, anomic
- **methods** — lobbying, strikes, demonstrations, petitions, media campaigns, litigation, boycotts
- **effectiveness** — size, finance, leadership, organisation, strategic position

## Public opinion
- **formed by** the media, parties, pressure groups, family, peers, schools
- **measured by** elections, referendums, opinion polls, the media
- the press as the **fourth estate**

## Elections
- **franchise** — universal and restricted
- **types** — direct, indirect, general, by-election, primary, run-off
- **systems** — simple majority; absolute majority; second ballot; alternative vote; proportional representation
- **electoral commission** — functions and problems
- **free and fair elections** — conditions
- **malpractices** — rigging, vote buying, thuggery, multiple voting

### Systems at a glance
| System | Winner | Main drawback |
|---|---|---|
| simple majority | most votes | may lack majority support |
| absolute majority | over half | may need more ballots |
| proportional representation | seats by share of votes | coalitions; complexity |

## Civil service
- **features** — permanence, neutrality, anonymity, impartiality, expertise, merit
- **classes** — administrative, executive, professional, clerical, auxiliary
- **problems** — red tape, corruption, political interference, nepotism
- **control** — ministerial, legislative, judicial, the commission

## Public corporations
- created by **statute**; board; service motive
- **control** — ministerial, parliamentary, judicial, public
- **commercialisation** (same owner, profit basis) and **privatisation** (ownership transferred)

## Local government
- **third tier**; 774; 1976 reform
- **functions** — markets, motor parks, sanitation, registration of births and deaths, local roads
- **revenue** — statutory allocation, rates, fees, licences, grants
- **problems** — funds, state interference, corruption, staff

## Pre-colonial systems
| | Hausa–Fulani | Yoruba | Igbo |
|---|---|---|---|
| nature | centralised, theocratic | monarchy with checks | acephalous, republican |
| ruler | emir | Alaafin / oba | none — elders, age grades, title holders |
| checks | Islamic law, officials | Oyomesi, Ogboni | community assembly |
| revenue | zakat, jangali, kharaj | tribute | levies when needed |

## Colonial administration
- **British** — indirect rule; crown colony and protectorate; success in the North, partial in the West, failure in the East
- **French** — assimilation, then association; centralised; citizens and subjects; *indigénat*; *Loi Cadre* (1956); the 1958 referendum

## Nationalism
- **factors** — internal (discrimination, exploitation, education, the press) and external (the Second World War, the Atlantic Charter, India, Pan-Africanism)
- **parties and leaders** — NNDP (Macaulay), NYM, NCNC (Azikiwe), AG (Awolowo), NPC (Bello), NEPU (Aminu Kano)

## Constitutions in order
| Year | Constitution | Remember |
|---|---|---|
| 1922 | Clifford | elective principle |
| 1946 | Richards | regionalism; North and South in one council |
| 1951 | Macpherson | consultation; Nigerian ministers |
| 1954 | Lyttleton | federalism; premiers |
| 1960 | Independence | parliamentary; Queen as head of state |
| 1963 | Republican | President; Supreme Court final |
| 1979 | Second Republic | presidential system |
| 1999 | Fourth Republic | 36 states; presidential |

## Other West African states — points often examined
- **Ghana** — first sub-Saharan colony to gain independence (**6 March 1957**) under **Kwame Nkrumah** and the Convention People's Party; a republic in 1960
- **Sierra Leone** — independence 1961 under Sir Milton Margai
- **The Gambia** — independence 1965 under Sir Dawda Jawara
- **Liberia** — never colonised; a republic since 1847

## Hints
For "features", "merits" and "demerits" questions, learn at least **six** points per topic; for comparisons, pair the points.`,
          examples: `**Example 1.** Give the main feature for which each of the 1922, 1946 and 1954 constitutions is remembered. *Answer:* **1922 — elective principle; 1946 — regionalism; 1954 — federalism**.

**Example 2.** Which West African colony was the first to gain independence, and when? *Answer:* **Ghana**, on **6 March 1957**.

**Example 3.** State two differences between a party and a pressure group. *Answer:* A party **contests elections** and has a **broad programme**; a pressure group **does not contest** and has **narrow interests**.`,
        },
        questions: [
          ["E", "The first country in sub-Saharan Africa to gain independence from colonial rule was", "Ghana", "Nigeria", "Sierra Leone", "The Gambia", "It became independent on 6 March 1957."],
          ["E", "The leader of Ghana at independence was", "Kwame Nkrumah", "Milton Margai", "Dawda Jawara", "William Tubman", "He led the Convention People's Party."],
          ["E", "The West African state that was never colonised by a European power is", "Liberia", "Ghana", "Senegal", "Togo", "It has been a republic since 1847."],
          ["M", "Which of the following is arranged in the correct chronological order?", "Clifford, Richards, Macpherson, Lyttleton", "Richards, Clifford, Lyttleton, Macpherson", "Macpherson, Clifford, Richards, Lyttleton", "Lyttleton, Macpherson, Richards, Clifford", "The dates are 1922, 1946, 1951 and 1954."],
          ["M", "The characteristic of the civil service which ensures continuity when governments change is", "permanence", "anonymity", "hierarchy", "expertise", "Civil servants hold office until retirement."],
          ["M", "Sierra Leone became independent in 1961 under the leadership of", "Sir Milton Margai", "Siaka Stevens", "Kwame Nkrumah", "Sir Dawda Jawara", "He was the first Prime Minister."],
          ["M", "Which of the following is both a function and a source of revenue of a local government?", "running of markets and motor parks", "printing of currency", "collection of customs duties", "conduct of external affairs", "Fees are charged for their use."],
          ["H", "A feature common to the Clifford and Richards constitutions was", "the absence of consultation with Nigerians", "an unofficial majority in the legislature", "the creation of regions", "the inclusion of the North in the Legislative Council", "Both were imposed by the governors."],
          ["H", "The political party that led Ghana to independence was the", "Convention People's Party", "United Gold Coast Convention", "National Liberation Movement", "Northern People's Party", "Nkrumah formed it in 1949."],
          ["H", "Which of the following best explains why proportional representation is said to be fairer than the simple majority system?", "seats are shared according to the votes each party wins", "the winner always has more than half of the votes", "it produces single-party governments", "it uses single-member constituencies", "Few votes are wasted."],
        ],
      },
      {
        week: 4,
        title: "WAEC revision: Nigerian government and international relations",
        subtopics: ["The republics and military rule", "Federalism and its problems", "Foreign policy", "International organisations"],
        objectives: ["Recall the features of Nigeria's republics and military regimes", "Explain the problems of Nigerian federalism", "State the principles of Nigeria's foreign policy", "Recall the aims, organs and problems of international organisations"],
        lesson: {
          title: "Revision 3 — Nigeria and the World",
          summary: "Revise Nigerian government since independence and international organisations.",
          minutes: 40,
          notes: `## The republics
| Republic | Dates | System | Head |
|---|---|---|---|
| First | 1963–1966 | parliamentary | President Azikiwe; PM Balewa |
| Second | 1979–1983 | presidential | President Shagari |
| Third (aborted) | 1992–1993 | presidential, two-party | — (June 12 annulled) |
| Fourth | 1999– | presidential, multi-party | Obasanjo (1999–2007); Yar'Adua; Jonathan; Buhari; Tinubu |

## Military regimes
Ironsi (1966) → Gowon (1966–75) → Murtala (1975–76) → Obasanjo (1976–79) → Buhari (1984–85) → Babangida (1985–93) → Abacha (1993–98) → Abubakar (1998–99).
- ruling bodies — **SMC**, **AFRC**, **PRC**
- laws — **decrees** and **edicts**
- reasons for coups; achievements; failures

## Federalism
- regions (3, then 4) → states (12, 19, 21, 30, 36)
- revenue allocation — commissions and principles (derivation, need, population, equality)
- problems — minorities, revenue, census, ethnicity, secession, over-centralisation
- **federal character** and the quota system

## Crises
Kano riots 1953; AG crisis 1962; census 1962–63; federal election 1964; Western election 1965; coups of 1966; civil war 1967–70; June 12, 1993.

## Foreign policy
- **Africa as centre-piece**; **non-alignment**; non-interference; equality of states; peaceful settlement
- factors — economy, geography, leadership, public opinion, international environment
- instruments — diplomacy, aid (Technical Aid Corps), peace-keeping (ECOMOG)

## International organisations at a glance
| Body | Founded | Headquarters | Remember |
|---|---|---|---|
| **UN** | 24 Oct 1945 | New York | six organs; veto; Nigeria the 99th member |
| **Commonwealth** | Statute of Westminster 1931 | London (Secretariat 1965) | Head — the British monarch; CHOGM |
| **OAU** | 25 May 1963 | Addis Ababa | Casablanca and Monrovia groups |
| **AU** | 2002 (Durban) | Addis Ababa | Constitutive Act; right to intervene |
| **ECOWAS** | 28 May 1975 | Abuja | Treaty of Lagos; ECOMOG |
| **OPEC** | Sept 1960 | Vienna | Baghdad; quotas; Nigeria joined 1971 |

### For each organisation, be able to give
1. **origin** — date, place, founders
2. **aims** — at least four
3. **organs** — names and one function each
4. **achievements** — four
5. **problems** — four
6. **Nigeria's role** and the **benefits** Nigeria derives

## Other bodies worth knowing
- the **Non-Aligned Movement** (Belgrade, 1961) — Nehru, Nasser, Tito, Nkrumah, Sukarno
- the **League of Nations** (1920) — failed for lack of force and the absence of the USA
- the **European Union** — a model of regional integration
- the **African Development Bank** — Abidjan
- **NEPAD** — Africa's development programme (2001)
- the **Lake Chad Basin Commission** and the **Niger Basin Authority**

## Key dates
| Date | Event |
|---|---|
| 1861 | annexation of Lagos |
| 1914 | amalgamation |
| 1922 | elective principle |
| 1946 | regionalism |
| 1954 | federation |
| 1 Oct 1960 | independence |
| 1 Oct 1963 | republic |
| 15 Jan 1966 | first coup |
| 1967–1970 | civil war |
| 1 Oct 1979 | Second Republic |
| 31 Dec 1983 | return of the military |
| 12 June 1993 | annulled election |
| 29 May 1999 | Fourth Republic |

## Final advice
- revise with **past-question styles** but answer in your own words
- in comparison questions use a **two-column** approach
- where a question has parts (a) and (b), allot time by the marks
- avoid long introductions; go straight to the points
- write legibly, number your answers correctly and leave time to read through

## Paper format (check the current syllabus for exact figures)
Typically an **objective paper** of fifty questions and an **essay paper** in two sections — elements of government, and political and constitutional developments in West Africa and international relations — with a required number of answers from each section.`,
          examples: `**Example 1.** List Nigeria's military heads of state in order. *Answer:* **Ironsi, Gowon, Murtala Mohammed, Obasanjo, Buhari, Babangida, Abacha, Abubakar**.

**Example 2.** For which organisation is the Treaty of Lagos the founding document? *Answer:* **ECOWAS**.

**Example 3.** What six things should you be able to state about any international organisation? *Answer:* Its **origin, aims, organs, achievements, problems and Nigeria's role** in it.`,
        },
        questions: [
          ["E", "The Non-Aligned Movement was formally launched at Belgrade in", "1961", "1945", "1975", "1991", "Its founders included Nehru, Nasser and Tito."],
          ["E", "The African Development Bank has its headquarters in", "Abidjan", "Abuja", "Addis Ababa", "Accra", "It finances development projects in Africa."],
          ["E", "The President of Nigeria at the start of the Fourth Republic was", "Olusegun Obasanjo", "Umaru Yar'Adua", "Goodluck Jonathan", "Muhammadu Buhari", "He served from 1999 to 2007."],
          ["M", "Which of the following shows the correct order of Nigeria's military rulers?", "Ironsi, Gowon, Murtala, Obasanjo", "Gowon, Ironsi, Obasanjo, Murtala", "Murtala, Gowon, Ironsi, Obasanjo", "Obasanjo, Murtala, Gowon, Ironsi", "They ruled between 1966 and 1979."],
          ["M", "The League of Nations failed partly because", "it had no force of its own and the United States did not join", "it had too many African members", "it was based in New York", "it had a Security Council with veto powers", "It could not stop aggression in the 1930s."],
          ["M", "Which organisation is correctly matched with its headquarters?", "OPEC — Vienna", "ECOWAS — Lomé", "African Union — Durban", "United Nations — Geneva", "The others are in Abuja, Addis Ababa and New York."],
          ["M", "The military returned to power in Nigeria, ending the Second Republic, on", "31 December 1983", "29 July 1975", "27 August 1985", "17 November 1993", "Major-General Buhari became Head of State."],
          ["H", "Which of the following correctly pairs a Nigerian republic with its system of government?", "First Republic — parliamentary", "Second Republic — parliamentary", "Fourth Republic — parliamentary", "First Republic — presidential", "The presidential system began in 1979."],
          ["H", "The programme adopted in 2001 as Africa's framework for economic development is", "NEPAD", "ECOMOG", "the Lagos Treaty", "the Atlantic Charter", "It stands for the New Partnership for Africa's Development."],
          ["H", "A problem shared by the OAU, ECOWAS and the United Nations is", "inadequate finance owing to members' failure to pay their dues", "a single common currency", "having too few members", "the absence of a secretariat", "This limits what each body can do."],
        ],
      },
    ],
  },
];
