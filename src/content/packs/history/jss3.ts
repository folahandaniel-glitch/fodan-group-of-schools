import type { TermPlan } from "../types";

/** JSS3 History — original FODAN content following the national Basic Education structure. */
export const jss3: TermPlan[] = [
  {
    classCode: "JSS3",
    term: 1,
    topics: [
      {
        week: 1,
        title: "The Clifford and Richards Constitutions",
        subtopics: ["The Clifford Constitution of 1922", "Merits and demerits of the Clifford Constitution", "The Richards Constitution of 1946", "Merits and demerits of the Richards Constitution"],
        objectives: ["State the main features of the Clifford Constitution", "Assess the Clifford Constitution", "State the main features of the Richards Constitution", "Assess the Richards Constitution"],
        lesson: {
          title: "First Steps in Constitution Making",
          summary: "Describe the first two colonial constitutions of Nigeria.",
          minutes: 40,
          notes: `## What is a constitution?
A **constitution** is the body of rules by which a country is governed — it sets out the organs of government, their powers and the rights of citizens.

## The Clifford Constitution (1922)
Introduced by Governor **Sir Hugh Clifford**, who abolished Lugard's Nigerian Council.

### Features
- a new **Legislative Council** of **46 members**: **27 officials** and **19 unofficial** members
- of the unofficial members, **4 were elected** — **3 for Lagos** and **1 for Calabar** — the rest were nominated to represent business interests and the provinces
- voters had to be adult **males** who had lived in the town for a year and had an income of at least **£100 a year**
- the council made laws for the **Colony and the Southern Provinces** only; the **North** was governed by the Governor's **proclamations**
- an **Executive Council** made up entirely of **British officials**
- the Governor could **veto** any decision

### Merits
- it introduced the **elective principle** for the first time in British West Africa
- it stimulated **political parties** (NNDP, 1923) and **newspapers**
- it gave Nigerians some experience of legislative work

### Demerits
- officials were in the **majority**; only four members were elected
- the franchise was limited to **Lagos and Calabar** and to wealthy men
- the **North was left out**, widening the gap between North and South
- no Nigerian sat on the Executive Council
- the Governor's powers were unchecked

## The Richards Constitution (1946)
Prepared by Governor **Sir Bernard Bourdillon** and introduced by **Sir Arthur Richards**; it came into force on **1 January 1947**.

### Aims
to promote the **unity** of Nigeria; to provide for its **diversity**; and to give Africans a **greater share** in discussing their own affairs.

### Features
- a Legislative Council for the **whole country**, including the North, with an **unofficial majority** (28 unofficial to 17 official members)
- only **4** members were still directly elected (Lagos and Calabar); the others were chosen by the regional councils or nominated
- it created **three regions** — **Northern, Western and Eastern** — each with a **House of Assembly**; the North also had a **House of Chiefs**
- the regional councils were **advisory** and served as electoral colleges for the central council
- the Executive Council remained official

### Merits
- it brought **North and South together** in one legislature for the first time
- it introduced **regionalism**, recognising Nigeria's diversity
- an unofficial (African) majority
- it linked the Native Authorities with the central government

### Demerits
- it was **imposed without consulting** Nigerians — the chief complaint
- the elective principle was not extended; most members were chiefs or nominees
- regional councils had **no real power**
- regionalism later encouraged **ethnic politics**
- it was accompanied by four "**obnoxious ordinances**" on land, minerals and the deposition of chiefs

### Reaction
The **NCNC**, led by Macaulay and Azikiwe, toured the country in 1946 to collect support and funds and sent a **delegation to London in 1947** to protest. Macaulay died during the tour.`,
          examples: `**Example 1.** What new principle did the Clifford Constitution introduce? *Answer:* The **elective principle**.

**Example 2.** How many regions did the Richards Constitution create? *Answer:* **Three** — North, West and East.

**Example 3.** What was the main criticism of the Richards Constitution? *Answer:* It was **imposed without consultation**.`,
        },
        questions: [
          ["E", "The Clifford Constitution was introduced in", "1922", "1914", "1946", "1951", "It replaced the Nigerian Council."],
          ["E", "The Richards Constitution divided Nigeria into", "three regions", "two regions", "four regions", "twelve states", "They were the North, West and East."],
          ["E", "The elective principle was first introduced by the", "Clifford Constitution", "Richards Constitution", "Macpherson Constitution", "Lyttleton Constitution", "Four members were elected."],
          ["M", "Under the Clifford Constitution, the towns that elected members were Lagos and", "Calabar", "Kano", "Ibadan", "Enugu", "Lagos had three seats and Calabar one."],
          ["M", "Under the Clifford Constitution, the North was governed by", "the Governor's proclamations", "the Legislative Council", "the emirs alone", "the House of Chiefs", "The council legislated only for the South."],
          ["M", "The Richards Constitution came into effect in", "1947", "1946", "1951", "1954", "It took effect on 1 January."],
          ["M", "The party that sent a delegation to London to protest against the Richards Constitution was the", "NCNC", "NPC", "AG", "NNDP", "It toured Nigeria in 1946 to raise support."],
          ["H", "The Richards Constitution was significant for national unity because it", "brought North and South into one legislature for the first time", "abolished the regions", "gave the vote to all adults", "created a Prime Minister", "The North had previously been excluded."],
          ["H", "A long-term criticism of the regionalism introduced in 1946 is that it", "encouraged regional and ethnic politics", "united the parties", "ended indirect rule", "reduced the Governor's power", "Each region became the base of one party."],
          ["H", "The property qualification of £100 a year under the Clifford Constitution meant that", "only a small number of well-off men could vote", "all adults could vote", "women had the vote", "chiefs elected the members", "The franchise was very narrow."],
        ],
      },
      {
        week: 2,
        title: "The Macpherson and Lyttleton Constitutions",
        subtopics: ["The Macpherson Constitution of 1951", "The crisis of 1953", "The Lyttleton Constitution of 1954", "The importance of federalism"],
        objectives: ["State the features of the Macpherson Constitution", "Explain the events of 1953", "State the features of the Lyttleton Constitution", "Explain why Nigeria adopted federalism"],
        lesson: {
          title: "Towards a Federation",
          summary: "Describe the constitutions of 1951 and 1954 and the crisis between them.",
          minutes: 40,
          notes: `## The Macpherson Constitution (1951)
Governor **Sir John Macpherson** avoided Richards's mistake: Nigerians were **widely consulted** — at village, district, provincial and regional meetings, ending in a **General Conference at Ibadan in January 1950**.

### Features
- a central **House of Representatives** of **148 members**, of whom **136** were Nigerians elected through the regional houses: **68 for the North, 34 for the West and 34 for the East**
- a central **Council of Ministers**: the Governor, six officials and **twelve Nigerian ministers** — four from each region
- **Regional Houses of Assembly** with power to **make laws** on certain subjects; **Houses of Chiefs** in the North and the West
- **Regional Executive Councils** with Nigerian ministers
- elections through **electoral colleges** (indirect)

### Merits
- made after **consultation**
- Nigerians in a majority in the legislatures and as **ministers** for the first time
- regions gained law-making powers

### Demerits
- **no Prime Minister** or premiers; ministers had no real control over departments
- the centre could override regional laws
- it produced **regional parties** — NPC, AG, NCNC — each controlling one region
- it broke down within two years

## The crisis of 1953
- in **March 1953** **Anthony Enahoro** of the Action Group moved in the House of Representatives that Nigeria should have **self-government in 1956**
- the NPC, feeling the North was not ready, proposed "**as soon as practicable**"; AG and NCNC members walked out
- northern members were **jeered** by Lagos crowds; northern leaders spoke of **secession** (the "eight-point programme")
- in **May 1953**, during an AG tour of the North, **riots broke out in Kano**; many were killed
- there was also a crisis in the Eastern House of Assembly
The British Colonial Secretary, **Oliver Lyttleton**, called conferences in **London (1953)** and **Lagos (1954)**.

## The Lyttleton Constitution (1954)
### Features
- Nigeria became a **federation** of three regions, with **Lagos** as **Federal Territory**
- the Governor became **Governor-General**; regional Lieutenant-Governors became **Governors**
- powers were divided: an **Exclusive List** (federal), a **Concurrent List** (both), and **residual** powers left to the **regions**
- each region had a **Premier** and its own **civil service, judiciary and marketing board**
- a House of Representatives of **184 directly elected** members (half from the North) with a **Speaker**
- regions could become **self-governing** when ready
- Southern Cameroons became a separate territory within the federation

### Merits
- it settled the form of government — **federalism**
- it gave regions real autonomy; removed officials from the regional legislatures
- it prepared the way for independence

### Demerits
- **no Prime Minister** at the centre until 1957
- the regions became **stronger than the centre**
- it deepened regionalism; the North was larger than the other two regions combined

## Why federalism?
size and population; **ethnic, religious and cultural diversity**; unequal development between regions; fear of domination; the existing regional structure and parties. A **federation** divides power between a central government and regional governments, so that each group manages its own affairs while remaining in one country.`,
          examples: `**Example 1.** What made the Macpherson Constitution different in the way it was made? *Answer:* Nigerians were **consulted at all levels**.

**Example 2.** Who moved the self-government motion in 1953? *Answer:* **Anthony Enahoro**.

**Example 3.** Which constitution made Nigeria a federation? *Answer:* The **Lyttleton Constitution** of 1954.`,
        },
        questions: [
          ["E", "The constitution of 1951 is named after Governor", "Macpherson", "Clifford", "Richards", "Robertson", "It followed wide consultation."],
          ["E", "Nigeria became a federation under the", "Lyttleton Constitution", "Clifford Constitution", "Richards Constitution", "Republican Constitution", "It took effect in 1954."],
          ["E", "The motion for self-government in 1956 was moved by", "Anthony Enahoro", "Tafawa Balewa", "Nnamdi Azikiwe", "S.L. Akintola", "He was a member of the Action Group."],
          ["M", "The General Conference that preceded the Macpherson Constitution was held in 1950 at", "Ibadan", "Lagos", "Kaduna", "Enugu", "It ended a long process of consultation."],
          ["M", "Under the Macpherson Constitution the North had how many of the 136 elected seats?", "68", "34", "50", "92", "It had half of the seats."],
          ["M", "The riots of May 1953 took place in", "Kano", "Lagos", "Enugu", "Ibadan", "They followed the self-government motion."],
          ["M", "Under the Lyttleton Constitution, powers not listed were left to the", "regions", "Governor-General", "House of Representatives", "Queen", "These are called residual powers."],
          ["H", "The NPC opposed self-government in 1956 mainly because it", "felt the North was not yet ready and feared southern domination", "wanted British rule for ever", "preferred a unitary system", "had no leaders", "It proposed 'as soon as practicable'."],
          ["H", "A major weakness of the Macpherson Constitution was that", "ministers lacked real control and the parties were regionally based", "Nigerians were not consulted", "it had no legislature", "it abolished the regions", "It broke down in the crisis of 1953."],
          ["H", "Federalism was considered suitable for Nigeria chiefly because of", "its size and its ethnic and cultural diversity", "its small population", "its single language", "the wishes of the Governor alone", "Each region could manage its own affairs."],
        ],
      },
      {
        week: 3,
        title: "The road to independence",
        subtopics: ["The constitutional conferences of 1957 and 1958", "The minorities question", "The 1959 federal election", "Independence in 1960"],
        objectives: ["Describe the decisions of the 1957 and 1958 conferences", "Explain the minorities question and the Willink Commission", "Describe the 1959 federal election and its result", "Describe the attainment of independence"],
        lesson: {
          title: "Freedom at Last",
          summary: "Narrate the final steps to Nigeria's independence.",
          minutes: 40,
          notes: `## The London Conference of 1957
- the **Western and Eastern Regions** became **self-governing** in **August 1957**
- the office of **Prime Minister of the Federation** was created; **Alhaji Abubakar Tafawa Balewa** of the NPC was appointed (**September 1957**) and formed a **national government** including all three major parties
- a second chamber, the **Senate**, was agreed
- a commission was set up to look into the fears of **minorities**

## The minorities question
In each region one large group dominated: the **Hausa-Fulani** in the North, the **Yoruba** in the West, the **Igbo** in the East. Smaller groups feared neglect and oppression and demanded **their own states**:
- a **Middle Belt** State (North)
- a **Mid-West** State (West)
- a **Calabar–Ogoja–Rivers (COR)** State (East)

### The Willink Commission (1957–58)
Chaired by **Sir Henry Willink**, it **rejected the creation of new states** before independence, arguing that this would delay independence and that new states would have their own minorities. Instead it recommended:
- a **Bill of Rights** (fundamental human rights) in the constitution
- a **Niger Delta Development Board**
- a single federal **police** force

## The 1958 Conference
- the **Northern Region** would become self-governing on **15 March 1959**
- **independence** was fixed for **1 October 1960**
- fundamental rights were written into the constitution

## The 1959 federal election
Held in **December 1959** for 312 seats.
| Party | Seats (approx.) |
|---|---|
| **NPC** | 134 |
| **NCNC / NEPU alliance** | 89 |
| **Action Group** | 73 |
| others | 16 |
No party had a majority. The **NPC and NCNC** formed a **coalition** government:
- **Tafawa Balewa** remained **Prime Minister**
- **Nnamdi Azikiwe** became President of the Senate and, in **November 1960**, the first Nigerian **Governor-General**
- **Obafemi Awolowo** became **Leader of the Opposition**
The regional premiers were **Sir Ahmadu Bello** (North), **Chief S.L. Akintola** (West) and **Dr Michael Okpara** (East).

## Independence
On **1 October 1960** Nigeria became an **independent** state within the **Commonwealth**. **Princess Alexandra** represented the Queen and handed over the constitutional instruments to the Prime Minister at the Race Course (now **Tafawa Balewa Square**), Lagos. The **green-white-green flag**, designed by **Taiwo Akinkunmi**, was raised. Nigeria joined the **United Nations** as its 99th member.

### The Independence Constitution
- a **parliamentary** system: Prime Minister and cabinet responsible to parliament
- the **Queen** remained Head of State, represented by the Governor-General
- a **bicameral** legislature: Senate and House of Representatives
- **federal** structure with three regions
- the **Judicial Committee of the Privy Council** in London remained the final court of appeal
- fundamental human rights

## Why Nigeria achieved independence peacefully
constitutional negotiation rather than war; agreement among the leaders in the end; Britain's changed policy after 1945; the pressure of nationalists, the press, workers and students.

## The Cameroons
In a UN **plebiscite** in **February 1961**, **Northern Cameroons** chose to join Nigeria; **Southern Cameroons** chose to join the Republic of Cameroon.`,
          examples: `**Example 1.** When did Nigeria become independent? *Answer:* **1 October 1960**.

**Example 2.** Who was the first Prime Minister? *Answer:* **Sir Abubakar Tafawa Balewa**.

**Example 3.** What did the Willink Commission recommend instead of new states? *Answer:* A **Bill of Rights** in the constitution.`,
        },
        questions: [
          ["E", "Nigeria gained independence on", "1 October 1960", "1 January 1914", "1 October 1963", "29 May 1999", "It remained in the Commonwealth."],
          ["E", "The first Prime Minister of Nigeria was", "Tafawa Balewa", "Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "He was first appointed in 1957."],
          ["E", "The Nigerian flag was designed by", "Taiwo Akinkunmi", "Ben Enwonwu", "Herbert Macaulay", "Wole Soyinka", "It is green, white and green."],
          ["M", "The commission that examined the fears of minorities was headed by", "Willink", "Lyttleton", "Macpherson", "Phillipson", "It reported in 1958."],
          ["M", "The Eastern and Western Regions became self-governing in", "1957", "1954", "1959", "1960", "The North followed in 1959."],
          ["M", "After the 1959 election, a coalition government was formed by the", "NPC and NCNC", "NPC and AG", "AG and NCNC", "NEPU and AG", "No party had a majority."],
          ["M", "The first Nigerian Governor-General was", "Nnamdi Azikiwe", "Tafawa Balewa", "James Robertson", "Adesoji Aderemi", "He took office in November 1960."],
          ["H", "The Willink Commission refused to recommend new states mainly because", "it would delay independence and create new minorities", "minorities did not exist", "the regions were too small", "Britain wanted more regions", "It proposed a Bill of Rights instead."],
          ["H", "Under the Independence Constitution, the final court of appeal was", "the Privy Council in London", "the Supreme Court of Nigeria", "the Senate", "the Governor-General", "This changed in 1963."],
          ["H", "Nigeria's independence was achieved mainly through", "constitutional negotiation rather than armed struggle", "a war of liberation", "a military coup", "a United Nations mandate", "Conferences settled each step."],
        ],
      },
      {
        week: 4,
        title: "The First Republic, 1960–1966",
        subtopics: ["The Republican Constitution of 1963", "Achievements of the First Republic", "The crises of the First Republic", "Why the First Republic failed"],
        objectives: ["State the features of the 1963 Republican Constitution", "State the achievements of the First Republic", "Describe the major crises of the period", "Explain why the First Republic collapsed"],
        lesson: {
          title: "Hope and Crisis",
          summary: "Describe the government, achievements and crises of Nigeria's First Republic.",
          minutes: 40,
          notes: `## The Republican Constitution (1 October 1963)
- Nigeria became a **republic**: the Queen ceased to be Head of State
- **Dr Nnamdi Azikiwe** became the first **President** — a **ceremonial** Head of State; the **Prime Minister** remained head of government
- the **Supreme Court of Nigeria** replaced the Privy Council as the final court of appeal
- the parliamentary and federal systems continued
- the **Mid-West Region** was created in **August 1963** from the Western Region after a referendum; its capital was **Benin City** and its premier **Chief Dennis Osadebay** — the only region created by constitutional means

## Achievements
- membership of the **UN**, the **Commonwealth** and a founding role in the **Organisation of African Unity (OAU, 1963)**
- **universities**: Nsukka (1960), Ife, Zaria and Lagos (1962)
- the **Kainji Dam** project, the **Niger Bridge** at Onitsha, refineries and factories; the **First National Development Plan (1962–68)**
- the **Central Bank of Nigeria** had begun in 1959
- regional progress: free primary education and television in the West; farm settlements in the East; agricultural and industrial projects in the North
- Nigerian troops served in the **UN force in the Congo**

## The crises
### 1. The Action Group crisis (1962)
A quarrel between **Chief Awolowo**, the party leader, and **Chief Akintola**, Premier of the West, split the party. When the Governor removed Akintola, fighting broke out in the Western House of Assembly. The federal government declared a **state of emergency** (May 1962) and appointed **Dr M.A. Majekodunmi** as Administrator for six months. Akintola returned to power with a new party.
### 2. The treason trial
**Awolowo** and others were tried for **treasonable felony** and sentenced to prison in **1963**.
### 3. The census crisis (1962–63)
The **1962 census** was cancelled amid accusations of inflation of figures. The **1963 recount** gave **55.6 million**, with the **North having more than half**. The East rejected it. Since seats were shared by population, the census was a struggle for power.
### 4. The federal election crisis (1964)
Two alliances faced each other: the **NNA** (NPC and Akintola's NNDP) and the **UPGA** (NCNC, AG, NEPU, UMBC). Complaining of malpractice, **UPGA boycotted** the election. For days the President hesitated to appoint a Prime Minister; a compromise produced a "broad-based" government.
### 5. The Western Region election (October 1965)
The election was massively rigged in favour of the NNDP. Violence followed — arson and killing known as "**Operation Wetie**"; law and order collapsed in the West.
### 6. Others
the **Tiv riots** (1960 and 1964); the **general strike of 1964**; the row over the **Anglo-Nigerian Defence Pact**, which was cancelled in 1962.

## Why the First Republic failed
1. **regionalism and ethnic politics** — parties were regional; leaders thought of their regions first
2. an **unbalanced federation** — the North was larger than all the other regions together
3. **electoral malpractice** — rigging, thuggery, intimidation
4. **census** disputes
5. **corruption** and lavish living of politicians
6. **use of federal power** against opponents (the emergency in the West)
7. the fears of **minorities** were ignored
8. intolerance of opposition; a "winner takes all" attitude
These led to the **military coup of 15 January 1966**.`,
          examples: `**Example 1.** Who became the first President in 1963? *Answer:* **Dr Nnamdi Azikiwe**.

**Example 2.** Which region was created in 1963? *Answer:* The **Mid-West Region**.

**Example 3.** Give two crises of the First Republic. *Answer:* The **census crisis** and the **Western Region election crisis of 1965**.`,
        },
        questions: [
          ["E", "Nigeria became a republic in", "1963", "1960", "1966", "1979", "It was on 1 October."],
          ["E", "The first President of Nigeria was", "Nnamdi Azikiwe", "Tafawa Balewa", "Shehu Shagari", "Olusegun Obasanjo", "He was a ceremonial Head of State."],
          ["E", "The region created in 1963 was the", "Mid-West", "Middle Belt", "South-East", "Lagos Region", "Its capital was Benin City."],
          ["M", "A state of emergency was declared in 1962 in the", "Western Region", "Northern Region", "Eastern Region", "Mid-West Region", "It followed the Action Group crisis."],
          ["M", "The Administrator appointed for the Western Region in 1962 was", "Majekodunmi", "Akintola", "Aderemi", "Osadebay", "He ruled for six months."],
          ["M", "The violence that followed the 1965 Western election was called", "Operation Wetie", "Operation Feed the Nation", "War Against Indiscipline", "Operation Wetin", "Houses and people were set on fire."],
          ["M", "Under the 1963 Constitution, the final court of appeal became the", "Supreme Court of Nigeria", "Privy Council", "Senate", "Court of Equity", "Appeals to London ended."],
          ["H", "The census was a source of crisis in the First Republic mainly because", "parliamentary seats and revenue depended on population figures", "people refused to be counted", "it was conducted by the British", "it cost too much", "Each region wanted higher figures."],
          ["H", "The structure of the federation was unbalanced in that", "the Northern Region was larger than the others combined", "all regions were equal", "Lagos was the largest region", "there were too many regions", "This created fear of domination."],
          ["H", "The basic reason for the collapse of the First Republic was", "regional and ethnic rivalry worsened by election rigging", "foreign invasion", "lack of universities", "the absence of a constitution", "Politics became a struggle between regions."],
        ],
      },
      {
        week: 5,
        title: "The military coups of 1966",
        subtopics: ["Causes of military intervention", "The coup of January 1966", "The Ironsi regime", "The coup of July 1966"],
        objectives: ["Explain why the military intervened in politics", "Narrate the coup of 15 January 1966", "Describe the Ironsi regime and the Unification Decree", "Narrate the counter-coup of July 1966 and its aftermath"],
        lesson: {
          title: "The Soldiers Take Over",
          summary: "Explain the two military coups of 1966.",
          minutes: 40,
          notes: `## Why the military intervened
- the **breakdown of law and order** in the Western Region
- **rigged elections** and the feeling that government could not be changed by the ballot
- **corruption** and nepotism among politicians
- **tribalism and regionalism**
- the politicians' use of the army in political disputes (e.g. the Tiv area, the West)
- ambition of some officers and the example of coups elsewhere in Africa

## The coup of 15 January 1966
A group of young officers, mostly majors — among them **Major Chukwuma Kaduna Nzeogwu** (who led in Kaduna) and **Major Emmanuel Ifeajuna** (Lagos) — struck in the night.
### Those killed
- **Sir Abubakar Tafawa Balewa**, the Prime Minister
- **Sir Ahmadu Bello**, Premier of the North
- **Chief S.L. Akintola**, Premier of the West
- **Chief Festus Okotie-Eboh**, the federal Finance Minister
- several **senior army officers**, most of them northerners
The premiers of the East and the Mid-West were not killed. The coup succeeded in Kaduna but **failed in Lagos**, where the head of the army, **Major-General J.T.U. Aguiyi-Ironsi**, rallied loyal troops. The remaining ministers handed power to him on **16 January 1966**.

## The Ironsi regime (January–July 1966)
- **Aguiyi-Ironsi** became **Head of the National Military Government** and **Supreme Commander**
- the constitution was suspended in part; parliament and political parties were abolished; rule was by **decree**
- **military governors** were appointed: **Lt-Col. Hassan Katsina** (North), **Lt-Col. Adekunle Fajuyi** (West), **Lt-Col. Chukwuemeka Odumegwu Ojukwu** (East), **Lt-Col. David Ejoor** (Mid-West)
- the coup was at first widely welcomed in the South

### Problems
- because most of those killed were northern and western leaders, while most of the plotters were Igbo, many northerners came to see it as an **Igbo coup**
- the plotters were detained but **not tried**
- **Decree No. 34 (24 May 1966)** — the **Unification Decree** — abolished the federation and the regions (renamed "groups of provinces") and unified the civil services. Northerners feared domination by better-educated southerners.
- riots broke out in northern towns in **May 1966**; many Igbo were killed

## The counter-coup of 29 July 1966
Northern officers and soldiers mutinied. **Aguiyi-Ironsi**, on a tour, was seized at **Ibadan** together with his host, **Lt-Col. Fajuyi**, who refused to abandon his guest; both were killed. Many Igbo officers and men were killed in barracks across the country.
After three days of uncertainty, **Lt-Col. Yakubu Gowon**, the Chief of Staff (Army), from the Middle Belt, became **Head of State** on **1 August 1966**.

## Aftermath
- Gowon **repealed Decree 34** and restored the federal system; he released Chief **Awolowo** and others from prison
- **Lt-Col. Ojukwu**, Military Governor of the East, **refused to recognise Gowon**, arguing that he was not the most senior surviving officer
- in **September–October 1966** there were **massacres of Igbo and other easterners** in the North; over a million fled to the East, and many non-easterners left the East
- an **Ad Hoc Constitutional Conference** in Lagos failed to agree
The country was moving towards **civil war**.

## Lessons
military intervention did not cure the political problems; it brought the divisions of society into the army itself.`,
          examples: `**Example 1.** Who led the January 1966 coup in Kaduna? *Answer:* **Major Chukwuma Kaduna Nzeogwu**.

**Example 2.** What did Decree No. 34 do? *Answer:* It **abolished the federation** and set up a **unitary** government.

**Example 3.** Who became Head of State after the July 1966 coup? *Answer:* **Lt-Col. Yakubu Gowon**.`,
        },
        questions: [
          ["E", "Nigeria's first military coup took place on", "15 January 1966", "29 July 1975", "1 October 1960", "31 December 1983", "It ended the First Republic."],
          ["E", "The first military Head of State of Nigeria was", "Aguiyi-Ironsi", "Yakubu Gowon", "Murtala Mohammed", "Olusegun Obasanjo", "He took over on 16 January 1966."],
          ["E", "The Head of State who emerged after the July 1966 coup was", "Yakubu Gowon", "Ojukwu", "Hassan Katsina", "Nzeogwu", "He took office on 1 August 1966."],
          ["M", "The Prime Minister killed in the January 1966 coup was", "Tafawa Balewa", "Ahmadu Bello", "Akintola", "Okotie-Eboh", "The others named were also killed."],
          ["M", "Decree No. 34 of May 1966 is also known as the", "Unification Decree", "Indigenisation Decree", "Land Use Decree", "Public Order Decree", "It abolished the regions."],
          ["M", "The Military Governor of the West who died with Ironsi was", "Adekunle Fajuyi", "David Ejoor", "Hassan Katsina", "Robert Adebayo", "He refused to abandon his guest."],
          ["M", "The Military Governor of the Eastern Region in 1966 was", "Ojukwu", "Gowon", "Ejoor", "Effiong", "He refused to recognise Gowon."],
          ["H", "The January 1966 coup came to be regarded in the North as sectional because", "most of those killed were northern and western leaders while most plotters were Igbo", "it was planned in Enugu", "it was announced in Igbo", "the British supported it", "The pattern of killings aroused suspicion."],
          ["H", "The Unification Decree provoked riots in the North because northerners feared", "domination of a unified civil service by better-educated southerners", "higher taxes", "the return of the politicians", "the loss of the emirs", "Regional safeguards were removed."],
          ["H", "The events of 1966 show that military intervention", "carried the country's ethnic divisions into the army itself", "ended all political problems", "restored the First Republic", "united the regions", "The army split along regional lines."],
        ],
      },
    ],
  },
  {
    classCode: "JSS3",
    term: 2,
    topics: [
      {
        week: 1,
        title: "The Nigerian Civil War, 1967–1970",
        subtopics: ["Causes of the war", "The course of the war", "The end of the war", "Effects and lessons"],
        objectives: ["Explain the remote and immediate causes of the civil war", "Outline the course of the war", "Describe how the war ended", "State the effects and lessons of the war"],
        lesson: {
          title: "A Nation Divided",
          summary: "Explain the causes, course and consequences of the Nigerian Civil War.",
          minutes: 45,
          notes: `## Remote causes
- the **amalgamation** of very different peoples without their consent, and separate development under colonial rule
- **regionalism** and ethnic rivalry in politics
- the **crises of the First Republic**: census, elections, the Western Region
- the **coups of 1966** and the killings of leaders and officers

## Immediate causes
- the **massacres of easterners** in the North in 1966 and the flight of refugees
- the **dispute between Gowon and Ojukwu** over leadership
- the failure of the **Aburi meeting** (Ghana, **January 1967**): the military leaders reached an agreement, but each side interpreted it differently — the East understood it to mean a loose confederation
- on **27 May 1967** Gowon declared a state of emergency and divided Nigeria into **twelve states** — three of them carved from the Eastern Region, separating the oil-rich minority areas from the Igbo heartland
- on **30 May 1967** **Lt-Col. Odumegwu Ojukwu** declared the Eastern Region the independent "**Republic of Biafra**"
- control of **oil** revenue was also at stake

## Course of the war
- **6 July 1967**: federal troops advanced — at first called a "**police action**"
- **August 1967**: Biafran forces invaded the **Mid-West** and reached **Ore** before being driven back
- federal forces took **Enugu** (October 1967), **Calabar** and later **Port Harcourt** (May 1968), cutting Biafra off from the sea
- Biafra was reduced to a small enclave around **Owerri** and **Umuahia**, supplied by night flights to the **Uli** airstrip
- the federal **blockade** caused terrible **famine**; pictures of starving children (kwashiorkor) shocked the world; relief agencies flew in food
- **foreign involvement**: Britain and the Soviet Union supplied arms to the federal side; France helped Biafra; **Tanzania, Gabon, Côte d'Ivoire and Zambia** recognised Biafra; the OAU supported Nigerian unity and sponsored peace talks at **Kampala** and **Addis Ababa**, which failed

## The end
In January 1970 Biafran resistance collapsed. **Ojukwu** left for **Côte d'Ivoire**; his deputy, **Major-General Philip Effiong**, surrendered. The formal surrender took place in Lagos on **15 January 1970**. Gowon declared "**No victor, no vanquished**".

## Effects
- **loss of life** — estimates range from one to three million, mostly civilians from hunger and disease
- destruction of roads, bridges, towns, farms and industries in the war zone
- refugees and broken families; loss of property ("abandoned property")
- heavy cost to the economy
- the federal government became much **stronger than the states**; the army grew very large
- **twelve states** replaced the four regions, easing minority fears
- wartime ingenuity in Biafra (local refining, weapons)
- bitterness that took long to heal

## Reconstruction
Gowon announced the **three Rs — Reconciliation, Rehabilitation and Reconstruction**: a general amnesty; reabsorption of many easterners into the public service; rebuilding of infrastructure. The **National Youth Service Corps (NYSC)** was set up in **1973** to promote unity among young graduates.

## Lessons
- disputes should be settled by **dialogue**, not force
- **justice and fairness** to all groups are the foundation of unity
- leaders must avoid inflammatory actions
- war destroys far more than it solves — "**never again**".`,
          examples: `**Example 1.** When did the civil war begin and end? *Answer:* **6 July 1967** to **15 January 1970**.

**Example 2.** Who declared the Republic of Biafra? *Answer:* **Lt-Col. Odumegwu Ojukwu**.

**Example 3.** What were the three Rs? *Answer:* **Reconciliation, Rehabilitation and Reconstruction**.`,
        },
        questions: [
          ["E", "The Nigerian Civil War lasted from 1967 to", "1970", "1969", "1975", "1966", "It ended in January."],
          ["E", "The leader who declared the Republic of Biafra was", "Ojukwu", "Gowon", "Effiong", "Ironsi", "He was Military Governor of the East."],
          ["E", "At the end of the war, Gowon declared,", "No victor, no vanquished", "To keep Nigeria one", "One North, one people", "Never again", "It set the tone for reconciliation."],
          ["M", "The meeting of Nigeria's military leaders in January 1967 was held at", "Aburi", "Kampala", "Addis Ababa", "Accra city hall", "It was in Ghana."],
          ["M", "Three days before the declaration of Biafra, Gowon divided Nigeria into", "twelve states", "four regions", "nineteen states", "six states", "It was announced on 27 May 1967."],
          ["M", "The Biafran officer who surrendered to the federal government was", "Philip Effiong", "Ojukwu", "Nzeogwu", "Banjo", "Ojukwu had left for Côte d'Ivoire."],
          ["M", "The scheme set up in 1973 to promote unity among young graduates is the", "NYSC", "UPE", "OFN", "MAMSER", "It followed the civil war."],
          ["H", "The creation of states in May 1967 weakened the secessionist cause mainly by", "separating the oil-producing minority areas from the Igbo heartland", "giving the East more seats", "ending the blockade", "moving the capital", "Minorities gained their own states."],
          ["H", "The Aburi agreement failed to prevent war because", "the two sides interpreted it differently", "it was never signed", "Ghana rejected it", "the OAU cancelled it", "The East understood it as confederation."],
          ["H", "A lasting political effect of the civil war was", "a much stronger federal government in relation to the states", "the return of the regions", "the end of military rule", "the break-up of Nigeria", "Power and revenue were centralised."],
        ],
      },
      {
        week: 2,
        title: "Military rule, 1970–1979",
        subtopics: ["The Gowon regime after the war", "The Murtala Mohammed regime", "The Obasanjo regime", "The return to civilian rule"],
        objectives: ["Describe the post-war policies of the Gowon regime", "Describe the reforms of Murtala Mohammed", "Describe the Obasanjo regime", "Explain the programme for return to civilian rule in 1979"],
        lesson: {
          title: "Oil Boom and Reform",
          summary: "Describe military rule in Nigeria from the end of the civil war to 1979.",
          minutes: 40,
          notes: `## The Gowon regime (1966–1975)
### After the war
- the **three Rs**
- the **oil boom**: oil prices rose sharply after 1973; Nigeria joined **OPEC** in **1971**; the **Nigerian National Oil Corporation** was set up (it became the **NNPC** in 1977)
- the **Second National Development Plan (1970–74)**: roads, bridges, refineries, universities
- the **Indigenisation Decree (1972)** reserved certain businesses for Nigerians
- the **naira and kobo** replaced the pound in **1973**; driving changed to the **right** in 1972
- the **NYSC** (1973)
- Nigeria played a leading part in founding **ECOWAS** (Lagos, **May 1975**)
- the **Udoji** salary awards (1974)

### Problems
- **corruption**, especially among state governors; the **cement scandal** (ships clogging Lagos port)
- inflation; a disputed **1973 census**
- in **October 1974** Gowon announced that the promised return to civilian rule in **1976** was "**unrealistic**"
He was overthrown in a **bloodless coup on 29 July 1975** while attending an OAU meeting in **Kampala**.

## The Murtala Mohammed regime (July 1975–February 1976)
**Brigadier (later General) Murtala Ramat Mohammed** ruled for barely **200 days**, with great energy:
- **removed** the military governors and **purged** the public service of thousands judged corrupt or inefficient
- created **seven new states** — making **nineteen** (February 1976)
- decided to move the federal capital from Lagos to **Abuja**
- announced a clear **timetable for return to civilian rule in 1979**
- set up a **Constitution Drafting Committee** under **Chief Rotimi Williams**
- cancelled the 1973 census
- a firm **foreign policy**: support for the liberation of **Angola** and southern Africa
He was **assassinated on 13 February 1976** in an abortive coup led by **Lt-Col. Buka Suka Dimka**.

## The Obasanjo regime (1976–1979)
**Lt-General Olusegun Obasanjo**, the deputy, took over, with **Brigadier Shehu Musa Yar'Adua** as Chief of Staff, Supreme Headquarters. He continued Murtala's programme:
- **local government reform (1976)**: a uniform system as a third tier of government
- **Universal Primary Education (UPE, 1976)**
- **Operation Feed the Nation (OFN, 1976)**
- the **Land Use Decree (1978)** vested land in each state in the Governor
- **FESTAC '77** — the Second World Black and African Festival of Arts and Culture
- a new **national anthem** ("Arise, O Compatriots") and pledge (1978)
- new universities, refineries (Warri, Kaduna), steel projects
- nationalised **British Petroleum** assets (1979) over Zimbabwe

## The return to civilian rule
- the **Constituent Assembly** (1977–78) debated the draft
- the **1979 Constitution** adopted an American-style **presidential system**
- the ban on politics was lifted in 1978; the **Federal Electoral Commission (FEDECO)** registered **five parties**: **NPN, UPN, NPP, GNPP and PRP**
- elections were held in 1979; on **1 October 1979** Obasanjo handed over to **Alhaji Shehu Shagari** — the first Nigerian military ruler to **hand power voluntarily to civilians**

## Assessment of military rule in the period
**Positive:** kept the country united; created states; built infrastructure; orderly hand-over.
**Negative:** corruption; waste of oil wealth and neglect of **agriculture**; centralisation of power; no elected representation.`,
          examples: `**Example 1.** Why was Gowon overthrown in 1975? *Answer:* **Corruption** in his government and his **postponement** of the return to civilian rule.

**Example 2.** How many states did Murtala Mohammed create? *Answer:* **Seven**, making **nineteen**.

**Example 3.** To whom did Obasanjo hand over in 1979? *Answer:* **Alhaji Shehu Shagari**.`,
        },
        questions: [
          ["E", "The Head of State assassinated on 13 February 1976 was", "Murtala Mohammed", "Yakubu Gowon", "Aguiyi-Ironsi", "Sani Abacha", "He had ruled for about 200 days."],
          ["E", "The naira replaced the pound in", "1973", "1960", "1979", "1986", "The kobo is its smaller unit."],
          ["E", "The military ruler who handed over to civilians in 1979 was", "Obasanjo", "Gowon", "Buhari", "Babangida", "He did so on 1 October."],
          ["M", "Murtala Mohammed increased the number of states to", "nineteen", "twelve", "twenty-one", "thirty", "He created seven new states in 1976."],
          ["M", "The decision to move the federal capital to Abuja was taken under", "Murtala Mohammed", "Gowon", "Shagari", "Abacha", "The move itself took place in 1991."],
          ["M", "The festival of arts and culture hosted by Nigeria in 1977 was", "FESTAC", "COJA", "NAFEST", "CHOGM", "It was held in Lagos and Kaduna."],
          ["M", "Nigeria joined OPEC in", "1971", "1960", "1979", "1986", "Oil had become the main export."],
          ["H", "The 1978 Land Use Decree is important because it", "vested all land in each state in the Governor", "abolished farming", "returned land to the chiefs", "gave land to foreigners", "It was meant to make land available for development."],
          ["H", "Gowon lost support in 1974–75 mainly because he", "postponed the return to civilian rule and tolerated corruption", "lost the civil war", "created too many states", "moved the capital", "He called the 1976 date unrealistic."],
          ["H", "The 1979 Constitution marked a major change from 1963 because it adopted", "a presidential system in place of the parliamentary system", "a unitary system", "a monarchy", "a one-party state", "The President became head of state and government."],
        ],
      },
      {
        week: 3,
        title: "The Second Republic, 1979–1983",
        subtopics: ["The 1979 Constitution and elections", "The Shagari administration", "Problems of the Second Republic", "The fall of the Second Republic"],
        objectives: ["Describe the 1979 Constitution and the elections", "Describe the programmes of the Shagari administration", "Identify the problems of the Second Republic", "Explain why the Second Republic fell"],
        lesson: {
          title: "A Second Attempt at Democracy",
          summary: "Describe Nigeria's Second Republic and why it collapsed.",
          minutes: 40,
          notes: `## The 1979 Constitution
- a **presidential system**: an **Executive President** elected by the people for four years (maximum two terms), who was both Head of State and Head of Government
- **separation of powers** between the executive, a **National Assembly** (Senate and House of Representatives) and the judiciary
- **nineteen states**, each with a **Governor** and House of Assembly
- to win, a presidential candidate needed the highest number of votes **and** at least **one-quarter of the votes in two-thirds of the states** — to ensure national spread
- the **federal character** principle: appointments must reflect the diversity of the country
- parties had to be **national** in membership
- fundamental rights; a **Code of Conduct** for public officers

## The parties and their leaders
| Party | Leader |
|---|---|
| **National Party of Nigeria (NPN)** | **Shehu Shagari** |
| **Unity Party of Nigeria (UPN)** | **Obafemi Awolowo** |
| **Nigerian People's Party (NPP)** | **Nnamdi Azikiwe** |
| **Great Nigeria People's Party (GNPP)** | **Waziri Ibrahim** |
| **People's Redemption Party (PRP)** | **Aminu Kano** |

## The 1979 presidential election
**Shagari** had the most votes and one-quarter in **twelve** states — but two-thirds of nineteen is **twelve and two-thirds**. FEDECO declared him winner, interpreting the requirement as a quarter of the votes in twelve states and a quarter of two-thirds of the votes in a thirteenth. **Awolowo** challenged this; the **Supreme Court** upheld Shagari. He was sworn in on **1 October 1979**, with **Dr Alex Ekwueme** as Vice-President.

## The Shagari administration
- an accord with the **NPP** gave it a working majority at first
- the **Green Revolution** programme for agriculture; **River Basin** authorities
- **housing** schemes; work on **Abuja**; **Ajaokuta** steel complex; new universities of technology
- state governments — especially UPN states — introduced **free education** and health programmes

## Problems
- the **oil glut**: oil prices fell from 1981; revenue dropped sharply
- massive **imports** (rice, luxury goods) and **import licence** rackets
- **corruption** on a large scale; inflated contracts; mysterious **fires** in public buildings that destroyed records
- **foreign debt** rose; unpaid salaries; shortages of "essential commodities"
- **austerity** measures (Economic Stabilisation Act, 1982)
- **expulsion of illegal aliens** (1983), mostly Ghanaians
- **religious riots** — the **Maitatsine** uprising in Kano (1980)
- bitter party quarrels; the impeachment of Governor **Balarabe Musa** of Kaduna (1981)

## The 1983 elections
The elections were marked by **rigging** and violence; the NPN claimed a "**landslide**". Serious riots followed in **Ondo and Oyo** States.

## The fall
On **31 December 1983** the military overthrew the government. **Major-General Muhammadu Buhari** became Head of State. The broadcast accused the politicians of **corruption, economic mismanagement and rigged elections**.

## Why the Second Republic failed
economic mismanagement; corruption; electoral malpractice; intolerance among parties; dependence on oil; the politicians had learnt little from the First Republic.`,
          examples: `**Example 1.** Who was President in the Second Republic? *Answer:* **Alhaji Shehu Shagari**.

**Example 2.** What system of government did the 1979 Constitution adopt? *Answer:* The **presidential system**.

**Example 3.** When did the Second Republic end? *Answer:* **31 December 1983**.`,
        },
        questions: [
          ["E", "The President of Nigeria in the Second Republic was", "Shehu Shagari", "Nnamdi Azikiwe", "Obafemi Awolowo", "Aminu Kano", "He belonged to the NPN."],
          ["E", "The Second Republic was overthrown on", "31 December 1983", "1 October 1979", "27 August 1985", "15 January 1966", "The military returned to power."],
          ["E", "The Vice-President in the Second Republic was", "Alex Ekwueme", "Augustus Aikhomu", "Atiku Abubakar", "Shehu Yar'Adua", "He served with Shagari."],
          ["M", "The Unity Party of Nigeria was led by", "Obafemi Awolowo", "Waziri Ibrahim", "Nnamdi Azikiwe", "Shehu Shagari", "It controlled several western states."],
          ["M", "The agricultural programme of the Shagari government was the", "Green Revolution", "Operation Feed the Nation", "DFRRI", "Better Life Programme", "It replaced the OFN."],
          ["M", "The body that conducted the 1979 and 1983 elections was", "FEDECO", "INEC", "NEC", "NECON", "It registered five parties in 1979."],
          ["M", "The religious uprising in Kano in 1980 is known as the", "Maitatsine riots", "Satiru rising", "Adubi rising", "Tiv riots", "Thousands were killed."],
          ["H", "The dispute over 'two-thirds of nineteen states' in 1979 concerned", "whether Shagari had the required spread of votes to win", "the number of ministers", "the creation of new states", "the seat of government", "The Supreme Court upheld his election."],
          ["H", "The economic crisis of the Second Republic was triggered mainly by", "a fall in oil prices while spending and imports stayed high", "a drought in the north", "the civil war", "the closure of the ports", "Revenue dropped and debt rose."],
          ["H", "The federal character principle in the 1979 Constitution was intended to", "ensure that appointments reflect the diversity of the country", "abolish the states", "limit the President to one term", "reduce the number of parties", "It aimed at national unity and fairness."],
        ],
      },
      {
        week: 4,
        title: "Military rule, 1983–1999",
        subtopics: ["The Buhari regime", "The Babangida regime", "June 12 and the Interim National Government", "The Abacha and Abubakar regimes"],
        objectives: ["Describe the Buhari regime", "Describe the Babangida regime and its transition programme", "Explain the June 12 crisis", "Describe the Abacha and Abubakar regimes"],
        lesson: {
          title: "The Long Road Back to Democracy",
          summary: "Describe military rule from 1983 to 1999.",
          minutes: 45,
          notes: `## The Buhari regime (December 1983–August 1985)
**Major-General Muhammadu Buhari**, with **Brigadier Tunde Idiagbon** as his deputy.
- the **War Against Indiscipline (WAI)**, launched in 1984: queuing, punctuality, environmental sanitation, patriotism
- trials of politicians for **corruption** by military tribunals; long jail terms
- **change of currency notes** (1984) to trap hoarded money
- strict control of imports; refusal of IMF conditions
- **Decree No. 2** (detention without trial) and **Decree No. 4** (against the press) — journalists were jailed
- harsh penalties, including retroactive death sentences for drug trafficking
Criticised as rigid and repressive, it was overthrown on **27 August 1985**.

## The Babangida regime (1985–1993)
**Major-General Ibrahim Badamasi Babangida** took the title of **President** — the first military ruler to do so.
- released detainees and repealed Decree 4
- after a national debate rejected an IMF loan, he introduced the **Structural Adjustment Programme (SAP, 1986)**: devaluation of the naira, removal of subsidies, privatisation — it brought hardship and protests
- agencies: **DFRRI** (rural roads), **MAMSER** (mass mobilisation), the **Better Life Programme** for rural women, the **People's Bank**, the **Federal Road Safety Corps** (1988)
- **states**: two in 1987 (21) and nine in 1991 (**30**)
- the seat of government moved to **Abuja** in **December 1991**
- a coup attempt by **Major Gideon Orkar** (April 1990) failed
- the journalist **Dele Giwa** was killed by a parcel bomb (1986)

### The transition programme
- repeatedly lengthened; old politicians were banned, then unbanned
- two government-created parties: the **Social Democratic Party (SDP)** and the **National Republican Convention (NRC)**
- an open-ballot and later the **Option A4** system

## June 12, 1993
The presidential election between **Chief M.K.O. Abiola (SDP)** and **Alhaji Bashir Tofa (NRC)** was judged the **freest and fairest** in Nigeria's history; Abiola was clearly winning across the country. On **23 June 1993** Babangida **annulled** it. Protests and strikes followed, especially in the south-west. Under pressure, Babangida "**stepped aside**" on **26 August 1993**.

## The Interim National Government
**Chief Ernest Shonekan** headed it for **82 days**. A court declared it illegal.

## The Abacha regime (November 1993–June 1998)
**General Sani Abacha** seized power on **17 November 1993**, dissolved all democratic structures and banned politics.
- **Abiola** was arrested in 1994 after declaring himself President and died in detention on **7 July 1998**; his wife **Kudirat** was murdered in 1996
- the **National Democratic Coalition (NADECO)** and oil workers led the opposition; many activists were jailed or exiled; **Obasanjo** and **Shehu Yar'Adua** were imprisoned for an alleged coup (Yar'Adua died in prison)
- the writer **Ken Saro-Wiwa** and eight other Ogoni activists were hanged on **10 November 1995**; Nigeria was **suspended from the Commonwealth**
- six new states in **1996** (**36**); the **Petroleum Trust Fund**; a 1994–95 constitutional conference; five parties that all adopted him as sole candidate
- Nigeria led **ECOMOG** peacekeeping in **Liberia** and **Sierra Leone**
- large-scale looting of public funds
Abacha died suddenly on **8 June 1998**.

## The Abubakar regime (June 1998–May 1999)
**General Abdulsalami Abubakar** released political prisoners, set up **INEC**, registered three parties (**PDP, APP, AD**), produced the **1999 Constitution**, held elections and handed over to **Chief Olusegun Obasanjo** on **29 May 1999**.`,
          examples: `**Example 1.** What was WAI? *Answer:* The **War Against Indiscipline** of the Buhari regime.

**Example 2.** Who won the annulled election of 12 June 1993? *Answer:* **Chief M.K.O. Abiola**.

**Example 3.** Who handed over to civilians in 1999? *Answer:* **General Abdulsalami Abubakar**.`,
        },
        questions: [
          ["E", "The War Against Indiscipline was launched by the regime of", "Buhari", "Babangida", "Abacha", "Gowon", "It began in 1984."],
          ["E", "The presidential election of 12 June 1993 was won by", "M.K.O. Abiola", "Bashir Tofa", "Ernest Shonekan", "Olu Falae", "It was annulled by Babangida."],
          ["E", "The military ruler who handed over power on 29 May 1999 was", "Abdulsalami Abubakar", "Sani Abacha", "Ibrahim Babangida", "Muhammadu Buhari", "He ruled for less than a year."],
          ["M", "The economic programme introduced by Babangida in 1986 was", "SAP", "WAI", "OFN", "NEEDS", "It involved devaluation and removal of subsidies."],
          ["M", "The two parties created by the Babangida government were the", "SDP and NRC", "PDP and APP", "NPN and UPN", "AD and APC", "The government funded and wrote their manifestos."],
          ["M", "The head of the Interim National Government in 1993 was", "Ernest Shonekan", "M.K.O. Abiola", "Sani Abacha", "Oladipo Diya", "It lasted 82 days."],
          ["M", "The number of states in Nigeria reached thirty-six under", "Abacha", "Babangida", "Obasanjo", "Gowon", "Six states were created in 1996."],
          ["H", "Nigeria was suspended from the Commonwealth in 1995 because of", "the execution of Ken Saro-Wiwa and other Ogoni activists", "the annulment of June 12", "the SAP riots", "the move to Abuja", "It happened during a Commonwealth summit."],
          ["H", "The annulment of the June 12 election is regarded as a turning point because it", "provoked a long struggle for democracy that ended military rule", "ended party politics for ever", "was welcomed by all Nigerians", "created new states", "June 12 is now Democracy Day."],
          ["H", "A common criticism of the Buhari regime of 1984–85 was that it", "restricted press freedom and detained people without trial", "encouraged indiscipline", "took an IMF loan", "created too many parties", "Decrees 2 and 4 were resented."],
        ],
      },
      {
        week: 5,
        title: "The Fourth Republic since 1999",
        subtopics: ["The 1999 Constitution and the return to democracy", "The Obasanjo and Yar'Adua administrations", "The Jonathan and Buhari administrations", "Achievements and challenges"],
        objectives: ["Describe the 1999 Constitution and the return to democracy", "Describe the Obasanjo and Yar'Adua administrations", "Describe the Jonathan and Buhari administrations", "Assess the achievements and challenges of the Fourth Republic"],
        lesson: {
          title: "Democracy Restored",
          summary: "Describe the Fourth Republic and its main developments.",
          minutes: 40,
          notes: `## The 1999 Constitution
- a **presidential** and **federal** system with **36 states**, the **Federal Capital Territory (Abuja)** and **774 local government areas**
- a **National Assembly**: **Senate** (109 members) and **House of Representatives** (360 members)
- a President elected for **four years**, with a maximum of **two terms**
- independent judiciary headed by the **Supreme Court**
- fundamental rights; federal character
- the **Independent National Electoral Commission (INEC)** conducts elections

## Chief Olusegun Obasanjo (1999–2007), PDP
- restored Nigeria's standing abroad; readmission to the Commonwealth
- anti-corruption agencies: **ICPC (2000)** and **EFCC (2003)**
- **GSM** mobile telephony (2001) transformed communication
- **banking consolidation** (2004–05)
- **debt relief**: about **18 billion US dollars** written off by the Paris Club (2005–06)
- **Universal Basic Education (UBE, 1999)**; **NAFDAC** reforms; privatisation; **NEEDS**
- challenges: adoption of **Sharia** criminal law in some northern states and religious riots; the **Odi** and **Zaki-Biam** military actions; Niger Delta militancy; an unsuccessful bid in 2006 to amend the constitution for a **third term**

## Alhaji Umaru Musa Yar'Adua (2007–2010), PDP
- the **first hand-over from one elected civilian president to another**
- admitted the flaws in his own election and set up an electoral reform panel
- the **Seven-Point Agenda**
- the **amnesty programme (2009)** for Niger Delta militants, which restored oil production
- his long illness led the National Assembly to invoke the "**doctrine of necessity**" (February 2010), making the Vice-President Acting President; he died on **5 May 2010**

## Dr Goodluck Jonathan (2010–2015), PDP
- the first President from the **Niger Delta** minorities; elected in his own right in **2011**
- the **Transformation Agenda**; new federal universities; railway revival; **Freedom of Information Act (2011)**; the **2014 National Conference**; rebasing of the economy (2014)
- challenges: the **Boko Haram** insurgency in the north-east, including the abduction of the **Chibok schoolgirls (April 2014)**; fuel-subsidy protests (2012); corruption
- in **2015** he **conceded defeat** before the final results — the first time an incumbent Nigerian President lost and peacefully handed over

## Muhammadu Buhari (2015–2023), APC
- the **All Progressives Congress (APC)** was formed in 2013 by a merger of opposition parties
- the **Treasury Single Account**; social investment programmes; rail and road projects; the Second Niger Bridge
- **June 12** was declared **Democracy Day** (2018) and Abiola honoured; the **Not Too Young To Run** Act (2018)
- challenges: economic recessions (2016, 2020); the **COVID-19** pandemic; banditry and kidnapping; farmer–herder clashes; the **#EndSARS** protests (October 2020)

## Bola Ahmed Tinubu (2023– ), APC
Sworn in on **29 May 2023** after an election that used the **BVAS** accreditation system; the removal of the fuel subsidy and exchange-rate reforms followed.

## Achievements of the Fourth Republic
the **longest period of unbroken civilian rule**; regular elections and peaceful transfers of power between parties; freer press and civil society; telecommunications revolution; a larger economy.

## Challenges
**insecurity**; **corruption**; **poverty and unemployment**; electoral malpractice and vote-buying; dependence on oil; poor infrastructure and power supply; ethnic and religious tensions; agitation for restructuring.

## The citizen's part
vote; obey the law; reject bribery and violence; hold leaders accountable; promote unity.`,
          examples: `**Example 1.** When did the Fourth Republic begin? *Answer:* **29 May 1999**.

**Example 2.** Which President introduced the Niger Delta amnesty? *Answer:* **Umaru Musa Yar'Adua**, in 2009.

**Example 3.** What was historic about the 2015 election? *Answer:* An **incumbent President was defeated** and handed over peacefully.`,
        },
        questions: [
          ["E", "The Fourth Republic began on", "29 May 1999", "1 October 1979", "12 June 1993", "1 October 1960", "Obasanjo was sworn in as President."],
          ["E", "The number of states in Nigeria today is", "36", "19", "30", "21", "There is also the Federal Capital Territory."],
          ["E", "The body that conducts federal elections in Nigeria is", "INEC", "EFCC", "ICPC", "NAFDAC", "It was set up in 1998."],
          ["M", "The Economic and Financial Crimes Commission was established in", "2003", "1999", "2010", "1985", "The ICPC had been set up in 2000."],
          ["M", "The amnesty programme for Niger Delta militants was introduced in 2009 by", "Yar'Adua", "Obasanjo", "Jonathan", "Buhari", "It restored oil production."],
          ["M", "The number of senators in the National Assembly is", "109", "360", "36", "774", "Three per state and one for the FCT."],
          ["M", "The party formed in 2013 by a merger of opposition parties is the", "APC", "PDP", "ANPP", "AD", "It won the 2015 presidential election."],
          ["H", "The 2015 presidential election is historically important because", "an incumbent President lost and conceded peacefully", "it was annulled", "only one party took part", "the military supervised it", "It was the first transfer of power between parties at the centre."],
          ["H", "The 'doctrine of necessity' was invoked by the National Assembly in 2010 in order to", "make the Vice-President Acting President during the President's illness", "create new states", "extend the President's term", "ban political parties", "It filled a gap in the constitution."],
          ["H", "The declaration of June 12 as Democracy Day in 2018 recognises", "the annulled 1993 election and the struggle for democracy that followed", "the date of independence", "the end of the civil war", "the amalgamation", "M.K.O. Abiola was honoured."],
        ],
      },
    ],
  },
  {
    classCode: "JSS3",
    term: 3,
    topics: [
      {
        week: 1,
        title: "BECE revision: the study of History and early Nigeria",
        subtopics: ["Meaning, sources and chronology", "Early man and traditions of origin", "Centres of ancient civilisation", "Early economy and technology"],
        objectives: ["Recall the meaning, sources and dating of History", "Recall early man and traditions of origin", "Recall the centres of ancient civilisation", "Recall the early economy and technology"],
        lesson: {
          title: "Revising Early Nigerian History",
          summary: "Consolidate JSS1 work on historical method and early Nigeria for the BECE.",
          minutes: 45,
          notes: `## History
study of the past from **evidence**; Herodotus; historian; importance — identity, understanding the present, lessons, unity.

## Sources
**primary / secondary**; **oral** (tradition, eyewitness), **written** (archives, travellers' accounts, chronicles), **archaeological** (excavation, artefacts, radiocarbon dating); linguistics, ethnography, numismatics, museums.

## Time
decade, century, millennium; **BC / AD**; timelines; no year 0; dating by reigns and events; **anachronism**.

## Land and peoples
Niger and Benue (confluence at **Lokoja**); vegetation zones and ways of life; over 250 ethnic groups; inter-group relations — trade, migration, marriage, war, religion.

## Early man
Stone Age (Early, Middle, Late); microliths; hunting and gathering → farming; **Iwo Eleru** (oldest skeleton); **Dufuna** canoe; Rop, Mejiro, **Daima**, Birnin Kudu, Ugwuele.

## Traditions of origin
**Oduduwa** and Ile-Ife; **Bayajidda**, Daura — Hausa Bakwai and Banza Bakwai; **Ogiso** → **Eweka I**; **Eri / Nri**; **Tsoede**; Sayf.

## Centres of civilisation
| Centre | State | Date | Known for |
|---|---|---|---|
| **Nok** | Kaduna | c. 1000 BC–AD 300 | terracotta; iron (Taruga); Bernard Fagg |
| **Igbo-Ukwu** | Anambra | 9th century AD | bronzes; beads; Isaiah Anozie; Thurstan Shaw |
| **Ife** | Osun | 12th–15th century | naturalistic brass and terracotta heads; Frobenius; Wunmonije |
| **Benin** | Edo | 13th century onwards | brass plaques and heads; ivory; guilds; moats |

**Lost-wax** casting; **terracotta** = baked clay.

## Technology and economy
iron smelting (furnace, bellows, bloom, slag); blacksmith; Ogun; effects of iron. Farming (yam, grains), bush fallowing, new American crops; crafts; periodic markets; barter; **cowries, manillas**; long-distance trade.

## Pre-colonial states
- **Kanem-Borno**: Mai; Sayfawa; Njimi → Ngazargamu → Kukawa; Idris Alooma; al-Kanemi
- **Hausa states**: Sarki; birni; Rumfa; Amina
- **Oyo**: Alaafin; Oyomesi; Bashorun; Ogboni; Are-Ona-Kakanfo; Ajele
- **Benin**: Oba; Uzama; Iyase; Ewuare; primogeniture
- **Igbo**: acephalous; Okpara; ofo; age-grades; Ozo; oracles
- **Niger Delta**: Amanyanabo; House system; Jaja; **Efik** — Ekpe
- **Nupe** (Etsu), **Igala** (Attah), **Jukun** (Aku Uka)`,
          examples: `**Example 1.** Which centre is the oldest? *Answer:* **Nok**.

**Example 2.** Which state had the Oyomesi? *Answer:* **Oyo**.

**Example 3.** Is an eyewitness account a primary or secondary source? *Answer:* **Primary**.`,
        },
        questions: [
          ["E", "The oldest known civilisation in Nigeria is", "Nok", "Ife", "Benin", "Igbo-Ukwu", "It dates back more than two thousand years."],
          ["E", "The Oyomesi were the kingmakers of", "Oyo", "Benin", "Kano", "Borno", "They were led by the Bashorun."],
          ["E", "The ruler of Kanem-Borno was known as the", "Mai", "Oba", "Sarki", "Attah", "The dynasty was the Sayfawa."],
          ["M", "An eyewitness account of an event is a", "primary source", "secondary source", "legend", "timeline", "It comes directly from the time."],
          ["M", "Which pair is correctly matched?", "Igbo-Ukwu — Thurstan Shaw", "Nok — Leo Frobenius", "Ife — Isaiah Anozie", "Benin — Bernard Fagg", "Shaw excavated Igbo-Ukwu in 1959–60."],
          ["M", "The system of government among most Igbo communities was", "decentralised", "an absolute monarchy", "a caliphate", "a military republic", "Authority was shared by elders, age-grades and assemblies."],
          ["M", "The art works of Ife differ from those of Nok in that Ife works include", "brass and copper heads", "only stone tools", "rock paintings", "written tablets", "Nok works are terracotta."],
          ["H", "Which sequence is in correct chronological order?", "Nok, Igbo-Ukwu, Ife, the coming of the Portuguese", "Ife, Nok, Igbo-Ukwu, the coming of the Portuguese", "Igbo-Ukwu, Nok, the coming of the Portuguese, Ife", "the coming of the Portuguese, Nok, Ife, Igbo-Ukwu", "From before Christ to the fifteenth century."],
          ["H", "The Oyo and Benin systems were alike in that both", "had councils of chiefs that limited the power of the king", "had no kings", "were ruled by emirs", "were city-states of traders", "Neither ruler was absolute."],
          ["H", "The archaeological finds at Nok, Igbo-Ukwu, Ife and Benin together disprove the claim that", "Africans had no civilisation before the coming of Europeans", "Nigeria has many ethnic groups", "iron was used in West Africa", "trade existed before 1800", "They show advanced art and technology."],
        ],
      },
      {
        week: 2,
        title: "BECE revision: trade, slavery and European contact",
        subtopics: ["The trans-Saharan trade", "Europeans and the slave trade", "Abolition and legitimate trade", "Explorers and missionaries"],
        objectives: ["Recall the trans-Saharan trade", "Recall the coming of Europeans and the slave trade", "Recall abolition and legitimate trade", "Recall the explorers and missionaries"],
        lesson: {
          title: "Revising Trade and Contact",
          summary: "Consolidate work on trade and early European contact for the BECE.",
          minutes: 45,
          notes: `## Trans-Saharan trade
camel; caravans; routes (Taghaza–Timbuktu; Tripoli–Fezzan–Bilma–Borno; to Kano and Katsina); **gold and salt**; Tuareg guides; effects — Islam, towns, empires, horses; decline — Atlantic trade, Moroccan invasion, colonial railways.

## Europeans
- reasons: sea route to India, gold, Christianity; caravel; Prince Henry
- **Portuguese** first (1470s); d'Aveiro at Benin (1485); Ughoton; pepper, ivory; manillas; new crops — maize, cassava
- English, Dutch, French followed

## Trans-Atlantic slave trade
- plantations in the Americas; **triangular trade**; **Middle Passage**
- ports: Badagry, Lagos, Bonny, Calabar
- sources: wars, raids, kidnapping, judicial sale; gun–slave cycle
- about twelve million shipped
- effects: depopulation, insecurity, decline of crafts, rise of coastal states, diaspora

## Abolition
- humanitarian (Quakers; **Wilberforce, Clarkson, Sharp, Equiano**) and economic (Industrial Revolution)
- **1807** trade abolished; **1833** slavery abolished in the British Empire
- naval squadron; **Freetown**; Liberia; treaties; Lagos bombarded 1851

## Legitimate trade
palm oil — "Oil Rivers"; trust system; comey; Courts of Equity; **Beecroft** (1849); **Goldie** and the **Royal Niger Company** (charter 1886; revoked end of 1899); Akassa raid (1895).

## Explorers
**Mungo Park** (Segu 1796; died at Bussa 1806); **Clapperton** (Sokoto); **Lander brothers** (mouth of the Niger, 1830); 1841 expedition; **Baikie** and quinine (1854); **Barth**.

## Missionaries
Portuguese failure; **Freeman** (Methodist, Badagry 1842); **Townsend** (CMS; *Iwe Irohin* 1859); **Crowther** (bishop 1864; Yoruba Bible); **Hope Waddell** (Calabar 1846); **Mary Slessor** (twins); Catholics at Onitsha (1885). Effects: schools, hospitals, literacy, new elite; cultural loss; British intervention.

## Nineteenth-century upheavals
- **Sokoto Jihad** (1804): Uthman dan Fodio; Gudu; emirates; Bello and Abdullahi
- **Yoruba wars**: fall of Oyo; Ibadan, Abeokuta; Osogbo (1840); Kiriji (1877–93)`,
          examples: `**Example 1.** In what year did Britain abolish the slave trade? *Answer:* **1807**.

**Example 2.** Who traced the Niger to its mouth? *Answer:* The **Lander brothers**.

**Example 3.** What was the chief export in legitimate trade? *Answer:* **Palm oil**.`,
        },
        questions: [
          ["E", "The Niger Delta was called the 'Oil Rivers' because of its trade in", "palm oil", "crude oil", "groundnut oil", "shea butter", "Petroleum was found much later."],
          ["E", "The trans-Atlantic slave trade took Africans mainly to", "the Americas", "Asia", "Australia", "North Africa", "They worked on plantations."],
          ["E", "Samuel Ajayi Crowther translated the Bible into", "Yoruba", "Hausa", "Efik", "Igbo only", "He also wrote grammars of other languages."],
          ["M", "Which pair is correctly matched?", "Hope Waddell — Calabar", "Henry Townsend — Onitsha", "Mary Slessor — Kano", "Thomas Freeman — Sokoto", "The Presbyterian mission began there in 1846."],
          ["M", "The company that governed the Niger territories from 1886 to 1899 was the", "Royal Niger Company", "United Africa Company of 1929", "African Association", "Lagos Company", "Its charter was revoked at the end of 1899."],
          ["M", "The heart of the trans-Saharan trade was the exchange of", "gold for salt", "slaves for guns", "palm oil for cloth", "cocoa for cars", "Salt came from the desert mines."],
          ["M", "The explorer who showed in 1854 that quinine could protect Europeans from malaria was", "Baikie", "Park", "Lander", "Clapperton", "No one died on his expedition."],
          ["H", "The abolition of the slave trade led indirectly to colonial rule because", "anti-slavery patrols, consuls and trade increased British interference", "it ended all trade with Europe", "Africans asked to be ruled", "it united the African states", "Intervention grew step by step."],
          ["H", "Both the trans-Saharan and the Atlantic trades contributed to", "the rise of powerful states that controlled the trade", "the end of all crafts", "the spread of Christianity in the north", "the building of railways", "Rulers gained wealth and arms."],
          ["H", "The Sokoto Jihad and the Yoruba wars were alike in that both", "transformed the political map of nineteenth-century Nigeria", "were caused by the British", "took place in the Niger Delta", "ended before 1800", "New states and capitals arose."],
        ],
      },
      {
        week: 3,
        title: "BECE revision: conquest and colonial rule",
        subtopics: ["British conquest and resistance", "Amalgamation and indirect rule", "Colonial economy and society", "Nationalism and political parties"],
        objectives: ["Recall the British conquest and Nigerian resistance", "Recall the amalgamation and indirect rule", "Recall the colonial economy and social changes", "Recall the growth of nationalism and parties"],
        lesson: {
          title: "Revising the Colonial Period",
          summary: "Consolidate work on conquest and colonial rule for the BECE.",
          minutes: 45,
          notes: `## Conquest
- **Berlin Conference** 1884–85 — effective occupation
- **Lagos**: bombarded 1851 (Kosoko); ceded **1861** (Dosunmu)
- **Jaja** deported 1887 (Johnston); **Nana** 1894; **Ijebu** 1892; **Akassa** 1895; **Benin 1897** (Ovonramwen)
- **North**: Lugard, Lokoja, **1 January 1900**; Kano and Sokoto **1903**; Attahiru at Burmi
- **Aro expedition** 1901–02; Ekumeku
- methods: treaties, gunboats, deportation, expeditions, divide and rule
- failure of resistance: Maxim gun; disunity

## Amalgamation
1906 Lagos + Southern Nigeria; **1 January 1914** — Lugard, Governor-General; economic reasons; name from **Flora Shaw**; Nigerian Council; North and South still separate.

## Indirect rule
through traditional rulers; Native Authority, Native Court, Native Treasury; Resident, District Officer; success in the **North**; partial in the **West** (Iseyin 1916; Adubi 1918); failure in the **East** — **warrant chiefs**; **Aba Women's War 1929** (Nwanyeruwa, Oloko).

## Colonial economy
raw materials and markets; railways (Lagos–Kano 1912; Port Harcourt–Enugu 1916); cocoa, groundnuts, cotton, palm produce, rubber; tin (Jos), coal (Enugu); currency board; UAC; taxation; marketing boards.

## Social change
mission and government schools; King's College 1909; Katsina College; Yaba 1934; Ibadan 1948; hospitals; new towns; educated elite; press — *West African Pilot*.

## Nationalism
- causes: discrimination, exploitation, education, press, wars
- NCBWA (1920, Casely Hayford)
- **Macaulay** — **NNDP 1923**
- **NYM** 1936 (Ikoli, Davies, Akinsanya; Azikiwe, Awolowo)
- Second World War: ex-servicemen; Atlantic Charter
- 1945 strike (**Imoudu**); Zikist Movement; Enugu shooting 1949
- **NCNC 1944** (Macaulay, Azikiwe); **AG 1951** (Awolowo); **NPC 1951** (Ahmadu Bello, Balewa); **NEPU** (Aminu Kano)

## Constitutions
| Year | Name | Key point |
|---|---|---|
| 1922 | Clifford | elective principle |
| 1946 | Richards | regions; North included |
| 1951 | Macpherson | consultation; ministers |
| 1954 | Lyttleton | federation; premiers |
| 1960 | Independence | parliamentary; Queen as Head of State |
| 1963 | Republican | President; Supreme Court final |`,
          examples: `**Example 1.** Which constitution introduced federalism? *Answer:* **Lyttleton, 1954**.

**Example 2.** Where did indirect rule fail? *Answer:* In the **East**.

**Example 3.** Which party was founded in 1944? *Answer:* The **NCNC**.`,
        },
        questions: [
          ["E", "The Colony of Lagos was annexed by Britain in", "1861", "1897", "1903", "1914", "Oba Dosunmu signed the treaty."],
          ["E", "The British official most associated with indirect rule is", "Lugard", "Clifford", "Richards", "Goldie", "He wrote The Dual Mandate."],
          ["E", "The NCNC was led after 1946 by", "Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "Aminu Kano", "He succeeded Herbert Macaulay."],
          ["M", "Which pair is correctly matched?", "Macpherson — 1951", "Clifford — 1946", "Richards — 1954", "Lyttleton — 1922", "The others are wrongly dated."],
          ["M", "The cash crop for which Kano became famous was", "groundnuts", "cocoa", "rubber", "palm kernels", "They were stacked in pyramids."],
          ["M", "The Benin expedition and the fall of Kano occurred respectively in", "1897 and 1903", "1861 and 1900", "1903 and 1914", "1851 and 1897", "Benin fell first."],
          ["M", "The first political party to win elections in Lagos was the", "NNDP", "NCNC", "AG", "NYM", "It won in 1923, 1928 and 1933."],
          ["H", "Arrange in chronological order: (1) amalgamation, (2) Aba Women's War, (3) fall of Sokoto, (4) Richards Constitution.", "3, 1, 2, 4", "1, 3, 2, 4", "3, 2, 1, 4", "2, 3, 1, 4", "1903, 1914, 1929, 1946."],
          ["H", "Indirect rule and the regional constitutions both contributed to", "the growth of regionalism in Nigerian politics", "a single national party", "rapid industrialisation", "the abolition of chiefs", "Regions developed apart."],
          ["H", "The Second World War hastened independence mainly because it", "weakened Britain and raised the expectations of Nigerians", "ended the cash-crop economy", "united the three regions", "abolished the Legislative Council", "Ex-servicemen and the Atlantic Charter were factors."],
        ],
      },
      {
        week: 4,
        title: "BECE revision: Nigeria since independence",
        subtopics: ["Independence and the First Republic", "Coups and the civil war", "Military regimes", "The republics and democratic rule"],
        objectives: ["Recall independence and the First Republic", "Recall the coups of 1966 and the civil war", "Recall the military regimes and their policies", "Recall the Second and Fourth Republics"],
        lesson: {
          title: "Revising Post-Independence Nigeria",
          summary: "Consolidate work on Nigeria since 1960 for the BECE.",
          minutes: 45,
          notes: `## Independence
conferences 1957, 1958; Willink Commission; 1959 election — NPC–NCNC coalition; **1 October 1960**; Balewa (PM), Azikiwe (Governor-General), Awolowo (Opposition).

## First Republic
1963 Republic — Azikiwe President; Mid-West Region; crises — AG split and emergency (1962), treason trial, census, 1964 election, Western election 1965 (Operation Wetie).

## 1966
- **15 January**: Nzeogwu; Balewa, Bello, Akintola, Okotie-Eboh killed; **Ironsi**
- Decree 34 (Unification)
- **29 July**: Ironsi and Fajuyi killed; **Gowon**

## Civil war
massacres; Aburi; 12 states (27 May 1967); Biafra (30 May 1967, **Ojukwu**); war **6 July 1967–15 January 1970**; Effiong surrendered; "No victor, no vanquished"; 3Rs; NYSC 1973.

## Heads of government — a timeline
| Period | Leader | Notes |
|---|---|---|
| 1960–66 | Balewa (PM) | First Republic |
| 1966 | Aguiyi-Ironsi | Decree 34 |
| 1966–75 | Gowon | 12 states; civil war; oil boom |
| 1975–76 | Murtala Mohammed | 19 states; Abuja |
| 1976–79 | Obasanjo | UPE; Land Use Decree; hand-over |
| 1979–83 | Shagari | Second Republic |
| 1984–85 | Buhari | WAI |
| 1985–93 | Babangida | SAP; 30 states; June 12 |
| 1993 | Shonekan | Interim government |
| 1993–98 | Abacha | 36 states |
| 1998–99 | Abubakar | transition |
| 1999–2007 | Obasanjo | Fourth Republic |
| 2007–10 | Yar'Adua | amnesty |
| 2010–15 | Jonathan | |
| 2015–23 | Buhari | |
| 2023– | Tinubu | |

## State creation
3 regions (1946) → 4 (1963) → **12 states** (1967) → **19** (1976) → 21 (1987) → 30 (1991) → **36** (1996).

## Constitutions since independence
1960, 1963, **1979** (presidential), 1989 (not fully used), **1999**.

## Recurring problems
ethnicity and regionalism; corruption; electoral malpractice; military intervention; dependence on oil; insecurity.

## Foundations of unity
federal character; NYSC; unity schools; national symbols; states creation; sport.

## Examination tips
learn **dates and names** in order; read all options; watch for words like NOT and EXCEPT; in "arrange in order" questions, date each event first.`,
          examples: `**Example 1.** How many states were created in 1967? *Answer:* **Twelve**.

**Example 2.** Who was Head of State from 1985 to 1993? *Answer:* **Ibrahim Babangida**.

**Example 3.** Which constitution introduced the presidential system? *Answer:* The **1979 Constitution**.`,
        },
        questions: [
          ["E", "Nigeria was first divided into twelve states in", "1967", "1963", "1976", "1991", "Gowon announced it on 27 May."],
          ["E", "The Second Republic lasted from 1979 to", "1983", "1985", "1993", "1999", "A coup ended it on 31 December."],
          ["E", "The current constitution of Nigeria came into force in", "1999", "1979", "1963", "1989", "It ushered in the Fourth Republic."],
          ["M", "Which of these leaders was a civilian head of government?", "Shehu Shagari", "Yakubu Gowon", "Sani Abacha", "Murtala Mohammed", "He was elected in 1979."],
          ["M", "The correct order of these military rulers is", "Gowon, Murtala Mohammed, Obasanjo", "Obasanjo, Gowon, Murtala Mohammed", "Murtala Mohammed, Gowon, Obasanjo", "Gowon, Obasanjo, Murtala Mohammed", "1966–75, 1975–76, 1976–79."],
          ["M", "Nigeria had nineteen states between", "1976 and 1987", "1967 and 1976", "1987 and 1991", "1991 and 1996", "Two more were added in 1987."],
          ["M", "The Head of State during the civil war was", "Yakubu Gowon", "Aguiyi-Ironsi", "Murtala Mohammed", "Olusegun Obasanjo", "He ruled from 1966 to 1975."],
          ["H", "The creation of more states since 1967 has been justified mainly as a way of", "meeting minority demands and bringing government closer to the people", "reducing the population", "ending federalism", "increasing the power of the regions", "It also weakened the old regional blocs."],
          ["H", "A problem common to the First and Second Republics was", "electoral malpractice and intolerance among politicians", "the absence of political parties", "foreign occupation", "too few states", "Both ended in military coups."],
          ["H", "The Fourth Republic differs from earlier republics chiefly in that it has", "lasted longest and seen power pass peacefully between parties", "had no elections", "been ruled by one President", "restored the regions", "Civilian rule has been unbroken since 1999."],
        ],
      },
    ],
  },
];
