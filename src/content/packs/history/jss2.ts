import type { TermPlan } from "../types";

/** JSS2 History — original FODAN content following the national Basic Education structure. */
export const jss2: TermPlan[] = [
  {
    classCode: "JSS2",
    term: 1,
    topics: [
      {
        week: 1,
        title: "The trans-Saharan trade",
        subtopics: ["Origin and routes", "Goods and organisation", "Problems of the trade", "Effects and decline"],
        objectives: ["Describe the origin and routes of the trans-Saharan trade", "Identify the goods exchanged and how the trade was organised", "State the problems faced by the traders", "Explain the effects and decline of the trade"],
        lesson: {
          title: "Caravans across the Desert",
          summary: "Describe the trade between West Africa and North Africa across the Sahara.",
          minutes: 40,
          notes: `## Origin
The **trans-Saharan trade** was the exchange of goods between **North Africa** and the **Western and Central Sudan** (the West African savanna) across the **Sahara Desert**. It existed in ancient times but grew greatly after the **camel** came into general use (from about the third century AD) and after the spread of **Islam** in North Africa (seventh century). It flourished from about the **eighth to the sixteenth centuries**.

## Why the camel?
The camel — the "**ship of the desert**" — can travel many days without water, carry heavy loads, and walk on sand.

## The main routes
1. **western**: Morocco (Fez, Sijilmasa) → **Taghaza** (salt mines) → Walata → **Timbuktu** and ancient Ghana/Mali
2. **central**: Tunis / Tripoli → Ghadames → Ghat → **Agades** → **Katsina and Kano**
3. **eastern**: Tripoli → **Fezzan** (Murzuk) → **Bilma** → **Kanem-Borno**
Routes followed lines of **oases**, where caravans rested and took water.

## Goods
| From West Africa (south → north) | From North Africa (north → south) |
|---|---|
| **gold** | **salt** (from Taghaza and Bilma) |
| **slaves** | **horses** |
| ivory, ostrich feathers | cloth, silk |
| **kola nuts** | weapons, swords, later firearms |
| leather goods ("Morocco leather"), dyed cloth | copper, glassware, beads |
| gum, pepper | books, paper, dates, cowries |
The heart of the trade was the exchange of **gold for salt**.

## Organisation
- traders travelled in **caravans** of hundreds or thousands of camels for safety
- a caravan leader and hired **guides** — often **Tuareg**, who also charged for protection
- journeys took **two to three months**
- southern market towns (Timbuktu, Gao, Kano, Katsina) had quarters for visiting merchants and **landlords-brokers** who lodged them and arranged sales
- early exchange was sometimes by **silent barter**; later by **gold dust, cowries and credit**
- rulers **taxed** goods entering and leaving their territory

## Problems
- **shortage of water**; wells could dry up or be poisoned
- **sandstorms** and extreme heat by day, cold by night
- **raiders** and bandits
- losing the way; sickness and death of men and animals
- language barriers; heavy tolls

## Effects on West Africa
- **rise of states and empires** — Ghana, Mali, Songhai, Kanem-Borno and the Hausa states grew rich from taxes and trade
- **growth of towns**: Timbuktu, Jenne, Gao, Kano, Katsina
- **spread of Islam**, Arabic literacy and learning
- **horses and weapons** strengthened armies
- new goods, crafts, architecture and ideas
- increased **slave raiding**
- links with the Mediterranean world

## Decline
- the **Moroccan invasion of Songhai** (1591) brought insecurity
- from the fifteenth century **Europeans on the Atlantic coast** drew trade southwards — the sea route was cheaper and safer
- exhaustion of some gold fields; abolition of the slave trade
- **colonial conquest** and the building of **railways** to the coast in the early twentieth century ended it.`,
          examples: `**Example 1.** Which animal made the trade possible? *Answer:* The **camel**.

**Example 2.** What two goods were the heart of the trade? *Answer:* **Gold and salt**.

**Example 3.** Give one effect of the trade on West Africa. *Answer:* The **spread of Islam** (or the rise of empires and towns).`,
        },
        questions: [
          ["E", "The trans-Saharan trade was carried on across the", "Sahara Desert", "Atlantic Ocean", "River Niger", "Indian Ocean", "It linked West and North Africa."],
          ["E", "The main animal used in the trans-Saharan trade was the", "camel", "horse", "donkey", "ox", "It is called the ship of the desert."],
          ["E", "The most important item brought south across the Sahara was", "salt", "gold", "kola", "ivory", "It was exchanged for gold."],
          ["M", "The famous salt mines on the western route were at", "Taghaza", "Timbuktu", "Kano", "Tripoli", "Salt slabs were carried south from there."],
          ["M", "The route from Tripoli through the Fezzan and Bilma led to", "Kanem-Borno", "ancient Ghana", "Benin", "Oyo", "It was the eastern route."],
          ["M", "Traders crossed the desert in large groups called", "caravans", "guilds", "houses", "fleets", "Numbers gave safety."],
          ["M", "The desert people who served as guides and protectors of caravans were the", "Tuareg", "Ijaw", "Nupe", "Aro", "They also charged tolls."],
          ["H", "A major long-term effect of the trans-Saharan trade on West Africa was", "the spread of Islam and literacy", "the introduction of Christianity", "the building of railways", "the end of kingdoms", "Muslim merchants and scholars came with the trade."],
          ["H", "The trans-Saharan trade declined mainly because", "European trade on the Atlantic coast drew commerce southwards", "camels died out", "salt lost its value", "Islam forbade trade", "The sea route was cheaper and safer."],
          ["H", "Rulers of the Sudanic states benefited from the trade chiefly through", "taxes on goods and control of markets", "working as guides", "mining salt themselves", "closing the routes", "The revenue supported courts and armies."],
        ],
      },
      {
        week: 2,
        title: "The coming of the Europeans",
        subtopics: ["Reasons for European exploration", "The Portuguese on the West African coast", "Early trade with Benin and the delta", "Other European nations"],
        objectives: ["State the reasons for European voyages of exploration", "Describe the arrival of the Portuguese on the Nigerian coast", "Describe early trade between Europeans and Nigerian peoples", "Identify other European nations that followed"],
        lesson: {
          title: "Ships on the Coast",
          summary: "Explain why and how Europeans first came to the Nigerian coast.",
          minutes: 40,
          notes: `## Reasons for European exploration (fifteenth century)
1. to find a **sea route to India and the Far East** for spices and silk, avoiding the Muslim-controlled land routes
2. to reach the source of **West African gold** directly, bypassing the Saharan middlemen
3. to **spread Christianity** and find a legendary Christian king, "Prester John"
4. **curiosity** and the desire for fame and adventure
5. improved technology: the **caravel** (a light, fast ship), the **compass**, the **astrolabe** and better maps
**Prince Henry "the Navigator"** of **Portugal** sponsored voyages down the African coast.

## The Portuguese advance
- 1440s: reached the Senegal river and Cape Verde
- **1471–72**: reached the Gold Coast and the **Bights of Benin and Biafra**; islands of **Fernando Po** and **São Tomé**
- **1482**: built **Elmina Castle** on the Gold Coast
- **1485–86**: **João Afonso d'Aveiro** visited **Benin**
- **1488**: Bartholomew Diaz rounded the Cape of Good Hope; **1498**: Vasco da Gama reached India
The Portuguese named **Lagos** (after a town in Portugal, meaning "lakes") and the **Forcados** and **Escravos** rivers.

## Early trade
The Portuguese traded from their ships and from a post at **Ughoton**, the port of Benin.
- they **bought**: **pepper**, ivory, cotton cloth, beads, palm oil and, increasingly, **slaves**
- they **sold**: **brass and copper bracelets (manillas)**, cloth, coral beads, mirrors, and later **guns** and spirits
The **Itsekiri** kingdom of **Warri** and the delta towns also traded with them.

## Other effects of Portuguese contact
- **new crops** from the Americas: **maize, cassava, sweet potato, tobacco, pineapple, guava**
- **Christian missions** in Benin and Warri — an Itsekiri prince was baptised, and Warri had Christian Olus for a time; but the missions did not last
- an Oba of Benin sent an **ambassador** to Portugal
- Portuguese words entered local languages, and a trade language developed

## Other European nations
From the late sixteenth century the Portuguese monopoly was broken by:
- the **English** (first voyages to Benin in the 1550s)
- the **Dutch**, who captured Elmina in 1637
- the **French**, **Danes**, **Swedes** and **Brandenburgers**
They formed chartered companies and competed fiercely, especially when the demand for **slaves** for American plantations grew.

## Features of the early contact
- Europeans stayed on the **coast**; malaria, the forest and the power of African states kept them out of the interior
- trade was conducted **on African terms**: rulers fixed prices, collected duties (**comey**) and controlled access
- for about four centuries, most Nigerian peoples never saw a European.`,
          examples: `**Example 1.** Which European nation first reached the Nigerian coast? *Answer:* **Portugal**.

**Example 2.** Who visited Benin in about 1485? *Answer:* **João Afonso d'Aveiro**.

**Example 3.** Name two crops introduced through the Portuguese. *Answer:* **Maize and cassava**.`,
        },
        questions: [
          ["E", "The first Europeans to reach the Nigerian coast were the", "Portuguese", "British", "French", "Dutch", "They arrived in the 1470s."],
          ["E", "The Portuguese prince who sponsored voyages of exploration was", "Henry the Navigator", "Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "He never sailed far himself."],
          ["E", "The name 'Lagos' was given by the", "Portuguese", "British", "Yoruba", "Dutch", "It means lakes."],
          ["M", "One reason for European voyages of exploration was to find a sea route to", "India", "Australia", "Brazil", "Egypt", "They wanted spices and silk."],
          ["M", "The Portuguese explorer who visited Benin in about 1485 was", "d'Aveiro", "Diaz", "da Gama", "Cabral", "Trade followed through Ughoton."],
          ["M", "The light, fast ship that made the voyages possible was the", "caravel", "canoe", "galleon only", "steamer", "It could sail against the wind."],
          ["M", "The Itsekiri kingdom that traded with the Portuguese was", "Warri", "Opobo", "Bonny", "Idah", "Its ruler is the Olu."],
          ["H", "Europeans remained on the coast for about four hundred years mainly because of", "disease, difficult terrain and the power of African states", "lack of ships", "the cold climate", "a ban by the Pope", "Malaria was a great killer."],
          ["H", "Early Afro-European trade is said to have been conducted on African terms because", "African rulers fixed prices, collected duties and controlled access", "Europeans set all the rules", "there were no rulers", "goods were given free", "Europeans depended on local middlemen."],
          ["H", "The desire to reach West African gold by sea was meant to", "bypass the Saharan middlemen", "help the Sudanic empires", "end the use of camels", "spread Islam", "Gold had reached Europe through North Africa."],
        ],
      },
      {
        week: 3,
        title: "The trans-Atlantic slave trade: origin and organisation",
        subtopics: ["Origin of the trade", "The triangular trade", "How slaves were obtained", "The Middle Passage"],
        objectives: ["Explain the origin of the trans-Atlantic slave trade", "Describe the triangular trade", "Describe how slaves were obtained and sold", "Describe the conditions of the Middle Passage"],
        lesson: {
          title: "The Trade in Human Beings",
          summary: "Explain how the trans-Atlantic slave trade began and operated.",
          minutes: 40,
          notes: `## Origin
The **trans-Atlantic slave trade** was the forced shipment of Africans across the **Atlantic Ocean** to work in the **Americas** and the **Caribbean (West Indies)**. It lasted from the **fifteenth to the nineteenth century**.
- the Portuguese first took Africans to Portugal and to sugar farms on **São Tomé**
- after **Columbus** reached the Americas (**1492**), Europeans set up **plantations** of **sugar, tobacco, cotton** and coffee, and **mines**
- the native American peoples died in great numbers from disease and overwork; European labourers were few
- Africans were thought to be strong, used to tropical farming, and were available through trade — so the demand for African slaves grew
- the first cargoes went directly from Africa to the Americas in the early sixteenth century

## The triangular trade
A three-stage voyage:
1. **Europe → Africa**: ships carried **guns, gunpowder, cloth, spirits, iron bars, beads and manillas**
2. **Africa → the Americas** — the **Middle Passage**: ships carried **slaves**
3. **the Americas → Europe**: ships carried **sugar, tobacco, cotton, rum and molasses**
Profit was made at every stage. The trade enriched ports such as **Liverpool** and **Bristol** in England and **Nantes** in France.

## Slave ports on the Nigerian coast
**Badagry, Lagos**, **Bonny, Brass, New Calabar (Kalabari)** and **Old Calabar**. The coast from the Volta to Lagos was called the "**Slave Coast**".

## How slaves were obtained
- **wars and raids** between states — prisoners were sold
- **kidnapping**
- **judicial punishment** — criminals, debtors and those condemned by oracles (e.g. the Aro oracle)
- **tribute** paid in people
- sale in times of famine
African rulers and merchants — **Oyo, Dahomey, the Aro, the delta Houses** — supplied slaves to the coast; Europeans seldom went inland. Guns received in exchange encouraged more raiding — the "**gun–slave cycle**".

## At the coast
Captives were marched in chains to the coast, held in **barracoons** (pens), examined, **branded** with hot irons and sold.

## The Middle Passage
The crossing took **six to ten weeks**.
- slaves were packed tightly below deck, **chained** together, with little air
- food and water were poor; filth and **disease** (dysentery, smallpox) spread
- many **died** — often one in six or more — and bodies were thrown overboard
- some **resisted**: they refused food, jumped into the sea or **revolted**

## In the Americas
Survivors were sold by auction, given new names, and forced to work without pay on plantations under the whip. Their children were born slaves.

## Scale
About **twelve million** Africans were shipped across the Atlantic over four centuries; millions more died in raids, on the march and at sea.`,
          examples: `**Example 1.** Why were African slaves wanted in the Americas? *Answer:* To work on **plantations and in mines**.

**Example 2.** What was the Middle Passage? *Answer:* The **voyage from Africa to the Americas** carrying slaves.

**Example 3.** Name two Nigerian slave ports. *Answer:* **Badagry and Bonny**.`,
        },
        questions: [
          ["E", "Slaves taken across the Atlantic were made to work mainly on", "plantations", "ships", "railways", "factories in Africa", "They grew sugar, tobacco and cotton."],
          ["E", "The voyage that carried slaves from Africa to the Americas was the", "Middle Passage", "Northern Route", "Silk Road", "Cape Route", "It was the second leg of the triangle."],
          ["E", "A slave port in the Lagos area was", "Badagry", "Kano", "Lokoja", "Jos", "Slaves were shipped from its beach."],
          ["M", "The trade that linked Europe, Africa and the Americas is called the", "triangular trade", "trans-Saharan trade", "legitimate trade", "barter trade", "It had three stages."],
          ["M", "The pens in which captives were held at the coast were called", "barracoons", "caravels", "plantations", "manillas", "They waited there for the ships."],
          ["M", "On the first leg of the triangular trade, ships from Europe carried", "guns, cloth and spirits", "slaves", "sugar and tobacco", "gold and ivory", "These were exchanged for captives."],
          ["M", "The main reason native Americans could not supply enough labour was that they", "died in large numbers from disease and overwork", "refused all contact", "moved to Europe", "were too wealthy", "Africans were brought to replace them."],
          ["H", "The 'gun–slave cycle' refers to the way", "guns obtained for slaves were used to capture more slaves", "slaves made guns", "guns were banned in Africa", "Europeans raided inland", "It increased warfare and insecurity."],
          ["H", "Europeans seldom went inland to capture slaves themselves because", "African rulers and merchants controlled the supply to the coast", "they opposed slavery", "there were no roads", "the trade was illegal", "They depended on African middlemen."],
          ["H", "The number of Africans shipped across the Atlantic during the trade is estimated at about", "twelve million", "one hundred thousand", "one million", "two hundred million", "Many more died before reaching the ships."],
        ],
      },
      {
        week: 4,
        title: "The effects and abolition of the slave trade",
        subtopics: ["Effects on Nigeria and Africa", "Reasons for abolition", "The abolitionists and the laws", "Suppression and its results"],
        objectives: ["State the effects of the slave trade on Nigeria and Africa", "Explain the reasons for abolition", "Identify the leading abolitionists and the laws passed", "Describe how the trade was suppressed and the results"],
        lesson: {
          title: "Ending the Trade",
          summary: "Explain the effects of the slave trade and how it was abolished.",
          minutes: 40,
          notes: `## Effects on Nigeria and Africa
**Social**
- **depopulation**: millions of young, strong men and women were removed
- **insecurity and fear**: wars, raids and kidnapping; villages moved to hills and forests
- break-up of **families** and communities; loss of trust
- human life was cheapened
**Economic**
- **farming and crafts declined** — people could not work safely, and cheap imported goods competed with local products
- Africa received goods of **little lasting value** (spirits, guns, cheap cloth) in exchange for its people
- coastal states and middlemen grew **rich and powerful**: Oyo, Dahomey, Bonny, Calabar
- new **crops** and currencies (manillas, cowries) spread
**Political**
- states with guns expanded; others were destroyed
- rulers came to depend on European trade
**Outside Africa**
- a large **African population (diaspora)** in the Americas, which carried African culture — Yoruba religion and words survive in **Brazil** and **Cuba**
- it contributed to the wealth that financed Europe's **Industrial Revolution**
- it encouraged **racist** ideas about Africans

## Reasons for abolition
**Humanitarian and religious**
- Christians — especially the **Quakers** and **Evangelicals** — preached that slavery was a sin against fellow human beings
- writers of the Enlightenment spoke of the **equality and rights of man**
**Economic**
- the **Industrial Revolution**: British factories needed **raw materials** (palm oil for lubricants and soap) and **markets** in Africa, not slaves; Africans were more useful at home as producers and customers
- sugar from the British West Indies had become less profitable; free labour was argued to be more efficient
**Resistance of the slaves**
- revolts, above all the **Haitian Revolution** (1791–1804), made slavery dangerous and costly

## The abolitionists
- **Granville Sharp** — won the **Somerset case** (1772): a slave became free on English soil
- **Thomas Clarkson** — collected evidence of the cruelties of the trade
- **William Wilberforce** — led the campaign in the British Parliament
- **Olaudah Equiano** — an **Igbo** man kidnapped as a boy, who bought his freedom and published his life story in **1789**, moving many readers
- **Ottobah Cugoano**, a Fante, also wrote against slavery

## The laws
- **Denmark** abolished the trade in 1803
- **Britain** abolished the **slave trade in 1807** and **slavery** throughout its empire in **1833**
- the **USA** banned the trade in 1808; slavery there ended in 1865; **Brazil** in 1888

## Suppression
- a British **naval squadron** patrolled the West African coast, seizing slave ships
- freed captives ("**recaptives**") were settled at **Freetown, Sierra Leone**; freed slaves from America founded **Liberia** (1822)
- **anti-slave-trade treaties** were signed with African rulers; those who refused were attacked — **Lagos was bombarded in 1851**
- **legitimate trade** (palm oil) was promoted, and **Christian missions** encouraged

## Results
- growth of **palm-oil trade**; missionary work and Western education; return of freed slaves (**Saro** from Sierra Leone, **Aguda** from Brazil) as teachers, clergy and traders
- increased **British interference**, leading to colonial rule
- domestic slavery in Africa continued for some time.`,
          examples: `**Example 1.** When did Britain abolish the slave trade? *Answer:* **1807**.

**Example 2.** Which former slave from Igboland wrote against the trade? *Answer:* **Olaudah Equiano**.

**Example 3.** Give one economic reason for abolition. *Answer:* The **Industrial Revolution** needed raw materials and markets, not slaves.`,
        },
        questions: [
          ["E", "Britain abolished the slave trade in", "1807", "1833", "1861", "1900", "Slavery itself ended in the empire in 1833."],
          ["E", "The leader of the campaign against the slave trade in the British Parliament was", "William Wilberforce", "Frederick Lugard", "George Goldie", "Mungo Park", "He worked with Clarkson and Sharp."],
          ["E", "Freed slaves were settled by the British at", "Freetown", "Elmina", "Accra", "Dakar", "It is in Sierra Leone."],
          ["M", "The Igbo ex-slave whose autobiography of 1789 helped the abolition cause was", "Olaudah Equiano", "Samuel Ajayi Crowther", "Jaja of Opobo", "Ottobah Cugoano", "He had bought his own freedom."],
          ["M", "A major social effect of the slave trade on Nigeria was", "depopulation and insecurity", "the growth of schools", "the building of railways", "the end of warfare", "Young and strong people were taken away."],
          ["M", "The Christian group that led early opposition to slavery was the", "Quakers", "Jesuits", "Crusaders", "Templars", "They held that slavery was a sin."],
          ["M", "The country founded in 1822 for freed slaves from America was", "Liberia", "Sierra Leone", "Gambia", "Ghana", "Its capital is Monrovia."],
          ["H", "The Industrial Revolution contributed to abolition because British industry now wanted", "raw materials and markets rather than slaves", "more plantation labour", "African soldiers", "to close African ports", "Palm oil was needed for machines and soap."],
          ["H", "The British bombardment of Lagos in 1851 was justified by them as", "an action to stop the slave trade", "revenge for Benin", "a defence of Portugal", "a religious war", "It also increased British influence."],
          ["H", "The survival of Yoruba religion and words in Brazil and Cuba is evidence of", "the African diaspora created by the slave trade", "Portuguese rule in Nigeria", "missionary work in Yorubaland", "the trans-Saharan trade", "Enslaved Africans kept their culture."],
        ],
      },
      {
        week: 5,
        title: "Legitimate trade and the Royal Niger Company",
        subtopics: ["Meaning and growth of legitimate trade", "Organisation of the palm-oil trade", "British consuls and the Oil Rivers", "The Royal Niger Company"],
        objectives: ["Explain the meaning and growth of legitimate trade", "Describe how the palm-oil trade was organised", "Explain the role of British consuls", "Describe the rise and end of the Royal Niger Company"],
        lesson: {
          title: "From Slaves to Palm Oil",
          summary: "Describe the trade that replaced the slave trade and how it led to British control.",
          minutes: 40,
          notes: `## Meaning
**Legitimate trade** was the lawful trade in **natural products** that replaced the slave trade in the nineteenth century.

## The products
- **palm oil** — the most important; used in Europe for **soap, candles and lubricating machines**. The Niger Delta became known as the "**Oil Rivers**".
- **palm kernels** (from the 1860s) — for margarine and cattle feed
- **groundnuts** and **cotton** (north), **cocoa** (from the 1880s, in the west), **rubber**, **timber**, ivory, shea butter

## Organisation
- palm oil was produced by **small farmers** in the hinterland — mainly Igbo, Ibibio and Urhobo
- **delta middlemen** — the Houses of Bonny, Brass, Kalabari, Opobo, the Itsekiri and the Efik — bought it inland and sold it to European firms on the coast
- European traders at first lived on **hulks** (old ships moored in the rivers)
- the **trust system**: Europeans gave goods on **credit** to the middlemen, who went inland to buy oil and repaid later; it caused many disputes
- duties called **comey** were paid to the rulers
- **Courts of Equity** — mixed courts of European and African traders — settled disputes
- currencies: manillas, cowries, brass rods; later British coins

## Effects of legitimate trade
- ordinary farmers, not only chiefs, could earn income
- continued use of **domestic slaves** to carry and process oil
- **rivalry** among the city-states and Houses (e.g. the civil war in Bonny that led **Jaja** to found **Opobo** in 1869)
- arrival of more British firms and steamships (regular service from 1852)
- growing **British political interference**

## British consuls
- **John Beecroft** was appointed the first **Consul for the Bights of Benin and Biafra** in **1849**, based at Fernando Po
- consuls intervened in local politics: deposing **King Pepple** of Bonny (1854), supporting the bombardment of Lagos (1851)
- after the **Berlin Conference (1884–85)**, Britain declared the **Oil Rivers Protectorate (1885)**, renamed the **Niger Coast Protectorate** in **1893**

## Opening the Niger
The use of **quinine** against malaria (shown by **Dr Baikie's** expedition of 1854) and **steamships** enabled European firms to trade up the Niger, bypassing the delta middlemen — who resisted.

## The Royal Niger Company
- **George Taubman Goldie** united the competing British firms on the Niger into the **United African Company (1879)**, later the **National African Company**
- he bought out French rivals and made **treaties** with rulers along the river, enabling Britain to claim the Niger at Berlin
- in **1886** the company received a **royal charter** and became the **Royal Niger Company (RNC)**, with power to **govern**, levy duties and keep an armed force, from its base at **Asaba** and later **Lokoja**
- it imposed a **monopoly**, shutting out African traders — the men of **Brass** attacked its depot at **Akassa** in **1895** under **King Koko**
- it conquered **Bida** and **Ilorin** in 1897
- because of complaints and French rivalry, the charter was **revoked**; on **1 January 1900** the British government took over its territories

## Significance
Trade led step by step to **colonial rule**: "the flag followed trade".`,
          examples: `**Example 1.** What was the chief product of legitimate trade? *Answer:* **Palm oil**.

**Example 2.** What was the trust system? *Answer:* Giving goods on **credit** to middlemen who repaid in produce.

**Example 3.** Who founded the Royal Niger Company? *Answer:* **George Goldie**.`,
        },
        questions: [
          ["E", "The most important product of legitimate trade in Nigeria was", "palm oil", "gold", "ivory", "coal", "The delta was called the Oil Rivers."],
          ["E", "The founder of the Royal Niger Company was", "George Goldie", "John Beecroft", "Frederick Lugard", "Macgregor Laird", "He united the British firms on the Niger."],
          ["E", "The first British Consul for the Bights of Benin and Biafra was", "John Beecroft", "Harry Johnston", "Ralph Moor", "Claude Macdonald", "He was appointed in 1849."],
          ["M", "The system by which European traders gave goods on credit to delta middlemen was the", "trust system", "House system", "warrant system", "barter system", "It often caused disputes."],
          ["M", "The Royal Niger Company received its charter in", "1886", "1849", "1861", "1900", "The charter gave it power to govern."],
          ["M", "The duties paid by European traders to delta rulers were known as", "comey", "jangali", "manillas", "tribute", "They were a source of royal income."],
          ["M", "The mixed courts that settled trade disputes in the delta were the", "Courts of Equity", "Native Courts", "Sharia Courts", "Magistrate Courts", "European and African traders sat on them."],
          ["H", "The men of Brass attacked Akassa in 1895 because the Royal Niger Company", "had shut them out of their traditional markets", "refused to sell guns", "banned Christianity", "abolished kingship", "Its monopoly ruined their trade."],
          ["H", "The delta middlemen opposed European firms trading up the Niger because it", "bypassed them and threatened their profits", "spread disease", "ended palm-oil production", "was against their religion", "They had controlled access to the interior."],
          ["H", "The charter of the Royal Niger Company was revoked at the end of 1899 mainly because of", "complaints about its monopoly and rivalry with France", "the death of Goldie", "a fall in palm-oil prices", "the abolition of slavery", "The British government then ruled directly."],
        ],
      },
      {
        week: 6,
        title: "European exploration of the Niger",
        subtopics: ["Why Europeans explored the interior", "Mungo Park", "Clapperton and the Landers", "Later expeditions and results"],
        objectives: ["State why Europeans explored the interior", "Describe the journeys of Mungo Park", "Describe the journeys of Clapperton and the Lander brothers", "Explain the results of the exploration"],
        lesson: {
          title: "Solving the Riddle of the Niger",
          summary: "Describe the European exploration of the River Niger and its results.",
          minutes: 40,
          notes: `## Why explore?
Europeans knew that a great river, the **Niger**, flowed in West Africa, but not its **course or mouth**. Some thought it joined the Nile or the Congo, or ended in a lake.
Reasons for exploration:
- **scientific curiosity** — the **African Association** was founded in London in **1788** to promote discovery
- **trade** — to find routes to inland markets and sources of raw materials
- **humanitarian** — to replace the slave trade with legitimate commerce
- **missionary** — to carry Christianity inland
- national **prestige**

Of course, Africans living along the river had always known it; "discovery" means discovery by Europeans.

## Mungo Park
A Scottish doctor.
- **first journey (1795–97)**: from the Gambia he reached the Niger at **Segu** in **1796** and confirmed that it flowed **eastwards**; he returned and wrote *Travels in the Interior Districts of Africa*
- **second journey (1805–06)**: he sailed down the river past Timbuktu but was drowned in the rapids at **Bussa** (in present-day Niger State) when his boat was attacked

## Denham, Oudney and Clapperton (1822–25)
They crossed the Sahara from **Tripoli**, reached **Lake Chad** and **Borno**, and Clapperton visited **Kano** and **Sokoto**, meeting **Sultan Muhammad Bello**.

## Clapperton's second journey (1825–27)
He travelled from **Badagry** through **Oyo** to Sokoto, where he died in 1827. His servant, **Richard Lander**, brought back his papers.

## The Lander brothers (1830)
**Richard and John Lander** went from Badagry to Bussa and travelled **down the Niger by canoe** to the sea at **Brass**, proving that the "Oil Rivers" were the **mouths of the Niger**. The riddle was solved.

## Later expeditions
- **Macgregor Laird (1832–34)** sent two steamers up the Niger to trade — most of the Europeans died of fever
- the **Niger Expedition of 1841**, sponsored by the British government and humanitarians (inspired by **Thomas Fowell Buxton's** ideas of "the Bible and the plough"), set up a model farm at **Lokoja**; it failed because of heavy deaths from malaria. **Samuel Ajayi Crowther** took part.
- **Dr William Baikie (1854)** on the *Pleiad* used **quinine** regularly — **no one died**. This was the turning point: Europeans could now survive inland. Baikie later settled at Lokoja.
- **Heinrich Barth (1850–55)**, a German working for Britain, travelled widely in Borno, Hausaland and to Timbuktu, and left detailed, accurate accounts.

## Results
- the course of the Niger and the geography of the interior became known to Europe
- **trade** up the Niger began — eventually the Royal Niger Company
- **missionaries** followed (the CMS Niger Mission, 1857)
- treaties were made with local rulers
- the way was prepared for **British colonial rule**
- the explorers' books are useful — though sometimes biased — sources of history.`,
          examples: `**Example 1.** Who first reached the Niger for Europe and where? *Answer:* **Mungo Park**, at **Segu** in 1796.

**Example 2.** Who traced the Niger to its mouth? *Answer:* **Richard and John Lander**, in 1830.

**Example 3.** What made the 1854 expedition a success? *Answer:* The use of **quinine** against malaria.`,
        },
        questions: [
          ["E", "The Scottish explorer who reached the Niger at Segu in 1796 was", "Mungo Park", "Richard Lander", "Hugh Clapperton", "Heinrich Barth", "He confirmed that it flows eastwards."],
          ["E", "Mungo Park died at", "Bussa", "Lokoja", "Sokoto", "Badagry", "His boat was wrecked in the rapids."],
          ["E", "The drug that protected Europeans against malaria was", "quinine", "penicillin", "aspirin", "chloroform", "It was used on the 1854 expedition."],
          ["M", "The brothers who traced the Niger to the sea in 1830 were the", "Landers", "Lairds", "Pepples", "Baikies", "They reached the sea at Brass."],
          ["M", "Clapperton died in 1827 at", "Sokoto", "Kano", "Oyo", "Tripoli", "He had met Sultan Bello there earlier."],
          ["M", "The society founded in London in 1788 to promote exploration was the", "African Association", "Royal Niger Company", "Church Missionary Society", "Aborigines Protection Society", "It sponsored Mungo Park."],
          ["M", "The German explorer who left detailed accounts of Borno and Hausaland was", "Heinrich Barth", "Leo Frobenius", "Gustav Nachtigal", "Karl Peters", "He travelled between 1850 and 1855."],
          ["H", "The 1841 Niger Expedition failed mainly because of", "heavy deaths from malaria", "attacks by the Sokoto army", "lack of ships", "the opposition of missionaries", "The model farm at Lokoja was abandoned."],
          ["H", "The Landers' journey was important chiefly because it proved that", "the Oil Rivers of the delta were the mouths of the Niger", "the Niger joined the Nile", "the Niger ended in Lake Chad", "Timbuktu was on the coast", "Trade could now go up the river from the sea."],
          ["H", "The most important long-term result of the exploration of the Niger was that it", "opened the interior to European trade, missions and later colonial rule", "ended the trans-Saharan trade at once", "united the Hausa states", "stopped the palm-oil trade", "Knowledge of the river was followed by penetration."],
        ],
      },
    ],
  },
  {
    classCode: "JSS2",
    term: 2,
    topics: [
      {
        week: 1,
        title: "Christian missionary activities in Nigeria",
        subtopics: ["Early Portuguese missions", "The nineteenth-century missions", "Leading missionaries", "Effects of missionary activities"],
        objectives: ["Describe the early Portuguese missions and why they failed", "Identify the missions of the nineteenth century and their areas of work", "Describe the work of leading missionaries", "State the effects of missionary activities"],
        lesson: {
          title: "The Bible and the School",
          summary: "Describe the coming of Christian missions and their impact.",
          minutes: 40,
          notes: `## Early Portuguese missions (fifteenth–seventeenth centuries)
Catholic priests worked in **Benin** and **Warri**. A church was built in Benin, and an Itsekiri prince was baptised. The missions **failed** because: the rulers were interested mainly in **guns and trade**; few missionaries came, and many died; they concentrated on the court; and the **slave trade** contradicted their message.

## The nineteenth-century revival
After abolition, humanitarians believed that Christianity, commerce and "civilisation" should go together. Freed Yoruba slaves in **Sierra Leone** who had become Christians (**Saro**) began to return home and asked for missionaries.

## The missions
| Mission | Start in Nigeria | Area |
|---|---|---|
| **Wesleyan Methodist** — **Thomas Birch Freeman** | **Badagry, September 1842** | Badagry, Abeokuta, Lagos |
| **Church Missionary Society (CMS, Anglican)** — **Henry Townsend** | Badagry, **December 1842**; Abeokuta 1846 | Yorubaland; the Niger |
| **Church of Scotland (Presbyterian)** — **Hope Waddell** | **Calabar, 1846** | Efik and Cross River area |
| **Southern Baptist** — **Thomas Bowen** | 1850 | Ijaye, Ogbomoso |
| **Roman Catholic** — Society of African Missions (SMA); Holy Ghost Fathers | Lagos 1860s; **Onitsha 1885** | Lagos, Yorubaland; Igboland |
| **Qua Iboe Mission** | 1887 | Ibibio area |
| **Sudan Interior Mission (SIM)**, Sudan United Mission | from the 1890s | Middle Belt and parts of the north |

## Leading figures
- **Samuel Ajayi Crowther** — a Yoruba boy from Osogun, enslaved, rescued by the British navy and educated in Freetown; ordained in 1843; led the **CMS Niger Mission** (Onitsha, 1857) with an all-African staff; consecrated the **first African Anglican bishop in 1864**; translated the **Bible into Yoruba** and wrote grammars of Yoruba, Igbo and Nupe
- **Henry Townsend** — founded the Abeokuta mission and the first newspaper, ***Iwe Irohin*** (1859)
- **Mary Slessor** — a Scottish Presbyterian who came to Calabar in **1876**, lived among the Efik and Okoyong, and campaigned against the **killing of twins**
- **Father Lutz** and **Bishop Shanahan** — Catholic work among the Igbo through **schools**
- **Thomas Birch Freeman**, son of an African father and English mother

## Methods
preaching; **schools**; medical work; learning local languages; **translation**; settlements for freed slaves and converts; training African agents.

## Effects
**Positive**
- **Western education**: first primary school at **Badagry (1843)**; **CMS Grammar School, Lagos (1859)**; teacher-training and industrial schools such as **Hope Waddell Institution (1895)**
- written forms of Nigerian languages; dictionaries; printing
- **hospitals** and dispensaries
- opposition to the slave trade, human sacrifice and twin-killing
- new crops and skills: carpentry, brick-making, printing
- a new **educated elite** — clergy, teachers, clerks, later nationalists
**Negative**
- some missionaries **condemned African culture** — names, music, dress, polygamy
- **division** in communities between converts and others, and between denominations
- some missionaries encouraged **British intervention** (e.g. against Lagos in 1851 and Ijebu in 1892), preparing the way for colonial rule
- uneven spread of education: the south gained early; in the Muslim north missions were restricted

## African churches
Discrimination against African clergy — Crowther was humiliated in his last years — led to independent **African churches** from 1888 (Native Baptist Church) and 1891 (United Native African Church).`,
          examples: `**Example 1.** Who brought the Methodist mission to Badagry in 1842? *Answer:* **Thomas Birch Freeman**.

**Example 2.** Who was the first African Anglican bishop? *Answer:* **Samuel Ajayi Crowther**, in 1864.

**Example 3.** Give one positive effect of the missions. *Answer:* The introduction of **Western education** (or hospitals).`,
        },
        questions: [
          ["E", "The first African Anglican bishop was", "Samuel Ajayi Crowther", "James Johnson", "Herbert Macaulay", "Henry Townsend", "He was consecrated in 1864."],
          ["E", "The missionary who campaigned against the killing of twins was", "Mary Slessor", "Hope Waddell", "Thomas Bowen", "Flora Shaw", "She worked in the Calabar area."],
          ["E", "The first mission station of the nineteenth century in Nigeria was at", "Badagry", "Kano", "Onitsha", "Lokoja", "The Methodists arrived there in 1842."],
          ["M", "The Presbyterian mission in Calabar was begun in 1846 by", "Hope Waddell", "Henry Townsend", "Thomas Freeman", "Father Lutz", "He came from the Church of Scotland mission."],
          ["M", "The first newspaper in Nigeria, Iwe Irohin, was started by", "Henry Townsend", "Samuel Crowther", "Herbert Macaulay", "John Payne Jackson", "It appeared at Abeokuta in 1859."],
          ["M", "The Holy Ghost Fathers began Catholic work at Onitsha in", "1885", "1842", "1861", "1914", "They worked through schools."],
          ["M", "The Yoruba Christians who returned from Sierra Leone were known as", "Saro", "Aguda", "Wangara", "Ilari", "Those from Brazil were called Aguda."],
          ["H", "The early Portuguese missions in Benin and Warri failed mainly because", "the rulers were more interested in trade and guns than in the faith", "the Pope forbade them", "there were too many missionaries", "the British drove them out", "The slave trade also contradicted their message."],
          ["H", "A negative effect of nineteenth-century missionary work was that some missionaries", "condemned African culture and encouraged British intervention", "refused to open schools", "opposed the abolition of the slave trade", "taught only in Arabic", "This helped prepare the way for colonial rule."],
          ["H", "Independent African churches arose from 1888 chiefly because of", "discrimination against African clergy in the mission churches", "a shortage of Bibles", "the spread of Islam", "orders from the colonial government", "The treatment of Bishop Crowther was a cause."],
        ],
      },
      {
        week: 2,
        title: "The Sokoto Jihad and the caliphate",
        subtopics: ["Background and causes", "The course of the jihad", "The organisation of the caliphate", "Effects of the jihad"],
        objectives: ["Explain the background and causes of the jihad", "Outline the course of the jihad", "Describe the organisation of the Sokoto Caliphate", "State the effects of the jihad on Nigeria"],
        lesson: {
          title: "A Revolution in Hausaland",
          summary: "Explain the Sokoto Jihad of 1804 and the state it created.",
          minutes: 40,
          notes: `## Background
By 1800 the Hausa states had been Muslim in name for centuries, but reformers complained that rulers and people **mixed Islam with traditional practices** and ruled unjustly. The leader of reform was **Uthman dan Fodio** (1754–1817), a **Fulani** scholar born in **Gobir**, who taught and preached for thirty years and gathered a large following at **Degel**.

## Causes
- **religious**: to purify Islam and establish government according to Islamic law
- **political**: oppression and corruption of the Hausa (**Habe**) rulers
- **economic**: heavy and unlawful **taxes**, especially the cattle tax (*jangali*) on Fulani herders; seizure of property
- **social**: enslavement of Muslims; grievances of the common people
- **immediate**: the kings of Gobir, **Nafata** and then **Yunfa**, restricted the Shehu's followers; Yunfa attacked them

## Course
- **February 1804**: Uthman withdrew (**hijrah**) to **Gudu** and was proclaimed **Commander of the Faithful**
- **June 1804**: his forces defeated Gobir at **Tabkin Kwatto**
- he gave **flags** to trusted leaders, who carried the war to other states: **Katsina, Kano, Zaria, Bauchi, Adamawa, Nupe, Ilorin**
- **1808**: **Alkalawa**, the Gobir capital, fell
- **Borno** was attacked, but **al-Kanemi** drove the jihadists back
- **1809**: **Sokoto** was founded as capital

## Organisation of the caliphate
- the head was the **Caliph (Sultan)** at **Sokoto**
- in 1812 the empire was divided for administration: **Muhammad Bello** (son) supervised the **east** from Sokoto; **Abdullahi** (brother) the **west** from **Gwandu**
- each conquered state became an **emirate** under an **emir** descended from a flag-bearer; emirs governed their own territories but
  - were confirmed by the Caliph
  - paid annual **tribute**
  - supplied troops
  - followed the Shari'ah
- officials: the **Waziri** (chief minister), **Alkali** (judge), **Galadima**, **Ma'aji** (treasurer)
- revenue: **zakat**, land tax (*kharaj*), **jizya** on non-Muslims, cattle tax
After Uthman's death in **1817**, **Bello** became Caliph.

## Effects
**Political**
- the disunited Hausa states were replaced by one large state — the **Sokoto Caliphate**, the biggest in West Africa in the nineteenth century
- **Fulani emirs** replaced Hausa kings; some Hausa rulers fled and founded new states (**Abuja**, **Maradi**)
- the fall of **Old Oyo** was hastened through **Ilorin**
**Religious and educational**
- Islam spread and was strengthened; mosques and Qur'anic schools multiplied
- a great output of **books** in Arabic, Fulfulde and Hausa by the Shehu, Abdullahi, Bello and **Nana Asma'u**
**Economic and social**
- greater security promoted **trade**; Kano became a great commercial centre
- Hausa became a common language over a wide area
- slave raiding continued on the frontiers
**Later**
- the emirate system became the basis of British **indirect rule** after 1903.`,
          examples: `**Example 1.** Who led the jihad? *Answer:* **Uthman dan Fodio**.

**Example 2.** How was the caliphate divided in 1812? *Answer:* **Bello** at Sokoto (east) and **Abdullahi** at Gwandu (west).

**Example 3.** Which state successfully resisted the jihad? *Answer:* **Borno**, under al-Kanemi.`,
        },
        questions: [
          ["E", "The Sokoto Jihad began in", "1804", "1903", "1851", "1750", "It started with the withdrawal to Gudu."],
          ["E", "The capital of the caliphate founded in 1809 was", "Sokoto", "Kano", "Gwandu", "Alkalawa", "Muhammad Bello built it."],
          ["E", "A state within the Sokoto Caliphate was called an", "emirate", "empire", "colony", "House", "It was ruled by an emir."],
          ["M", "The western part of the caliphate was administered from", "Gwandu", "Sokoto", "Zaria", "Yola", "Abdullahi dan Fodio supervised it."],
          ["M", "Leaders who carried the jihad to other states received from the Shehu", "flags", "guns", "crowns", "horses", "They are called flag-bearers."],
          ["M", "The Hausa rulers overthrown by the jihad are often referred to as the", "Habe", "Sayfawa", "Oyomesi", "Ogiso", "Fulani emirs replaced them."],
          ["M", "The judge in an emirate was the", "Alkali", "Waziri", "Ma'aji", "Madawaki", "He applied Islamic law."],
          ["H", "Emirs showed their loyalty to the Caliph mainly by", "paying tribute and seeking confirmation of their appointment", "living in Sokoto", "giving up their armies", "abolishing courts", "They also supplied troops."],
          ["H", "One political effect of the jihad outside Hausaland was", "the weakening and fall of Old Oyo through Ilorin", "the conquest of Benin", "the founding of Lagos", "the end of the Aro", "Afonja's revolt was taken over by the Fulani."],
          ["H", "The caliphate later proved useful to the British because", "its emirate system became the basis of indirect rule", "it supplied palm oil", "it had no rulers", "it welcomed missionaries", "Existing rulers were used to govern."],
        ],
      },
      {
        week: 3,
        title: "The Yoruba wars of the nineteenth century",
        subtopics: ["Causes of the wars", "Major wars and new towns", "The Kiriji War and the peace", "Effects of the wars"],
        objectives: ["Explain the causes of the Yoruba wars", "Identify the major wars and the new towns that arose", "Describe the Kiriji War and how peace was made", "State the effects of the wars"],
        lesson: {
          title: "A Century of Conflict",
          summary: "Describe the wars that followed the collapse of the Old Oyo Empire.",
          minutes: 40,
          notes: `## Causes
1. the **collapse of Old Oyo** — its fall (about 1817–1835) removed the power that had kept order; a struggle began to fill the vacuum
2. the **Fulani advance** from **Ilorin**, pushing refugees southwards
3. the **slave trade** — wars produced captives for sale, and later for labour on palm-oil farms
4. competition for **trade routes** to the coast, especially for **firearms**
5. **ambition of war leaders** and rivalry among the new states
6. desire of subject peoples (Ekiti, Ijesa) for **independence**

## The main wars
- **Owu War (about 1821–26)**: Ife and Ijebu, with Oyo refugees, destroyed **Owu**; the Egba towns were then overrun
- the **Egba** regrouped and founded **Abeokuta** (about 1830) under **Sodeke**, sheltered by Olumo Rock
- Oyo refugees and soldiers settled at **Ibadan** (about 1829), which became a **military republic** without a king, led by war chiefs; and at **Ijaye** under **Kurunmi**
- **Alaafin Atiba** founded **New Oyo** (Ago d'Oyo)
- **Battle of Osogbo (about 1840)**: **Ibadan defeated the Ilorin Fulani**, stopping their advance into the forest
- **Dahomey** attacked Abeokuta in 1851 and 1864 and was beaten back
- **Ijaye War (1860–62)**: Ibadan destroyed Ijaye; Kurunmi, who had refused to recognise the new Alaafin, died
- Ibadan built an **empire**, placing agents (**Ajele**) over Ijesa, Ekiti and others

## The Kiriji (Ekitiparapo) War, 1877–1893
- the Ekiti, Ijesa and others formed the **Ekitiparapo** alliance under **Ogedengbe** of Ilesa to throw off Ibadan's rule; **Ilorin**, the **Egba** and **Ijebu** also opposed Ibadan
- Ibadan, under the Are-Ona-Kakanfo **Latosa**, fought on several fronts at once
- the armies faced each other at **Kiriji** (near Imesi-Ile) for years; the name imitates the sound of the cannons
- neither side could win; trade was ruined
- **peace**: missionaries (**Rev. Samuel Johnson**, **Charles Phillips**) and the Lagos government mediated; a **treaty was signed in 1886**, but fighting between Ibadan and Ilorin went on until **Governor Carter** toured the interior in **1893** and imposed peace

## Effects
- **destruction** of towns (Owu, Ijaye) and loss of life
- **movement of population** southwards; rise of **new towns**: Ibadan, Abeokuta, New Oyo
- new forms of government: Ibadan's military republic; Abeokuta's federation
- the **Alaafin's** power declined; **warriors** rose in importance
- increase in **slaves**, used in armies and farms
- spread of **firearms**
- the Egba welcomed **missionaries** as allies; Christianity and education spread
- Islam also spread
- most important: the wars gave the **British** the opportunity to intervene as peacemakers — the **Ijebu expedition (1892)** and treaties of 1893 brought Yorubaland under **British rule**

## Source
Samuel Johnson's *The History of the Yorubas* is the classic account.`,
          examples: `**Example 1.** What was the root cause of the Yoruba wars? *Answer:* The **collapse of the Old Oyo Empire**.

**Example 2.** Which battle stopped the Fulani advance into Yorubaland? *Answer:* The **Battle of Osogbo** (about 1840), won by Ibadan.

**Example 3.** Who led the Ekitiparapo? *Answer:* **Ogedengbe** of Ilesa.`,
        },
        questions: [
          ["E", "The Yoruba wars of the nineteenth century followed the collapse of", "Old Oyo", "Benin", "Kanem-Borno", "Lagos", "Its fall left a power vacuum."],
          ["E", "The Egba founded a new town called", "Abeokuta", "Ibadan", "Ijaye", "Ilesa", "It is sheltered by Olumo Rock."],
          ["E", "The leader of the Ekitiparapo forces was", "Ogedengbe", "Kurunmi", "Latosa", "Sodeke", "He came from Ilesa."],
          ["M", "At the Battle of Osogbo, Ibadan defeated the forces of", "Ilorin", "Dahomey", "Abeokuta", "Benin", "This stopped the Fulani advance."],
          ["M", "The ruler of Ijaye who refused to recognise the new Alaafin was", "Kurunmi", "Afonja", "Atiba", "Oluyole", "Ijaye was destroyed in 1862."],
          ["M", "The Kiriji War lasted from 1877 to", "1893", "1886", "1900", "1861", "A treaty was signed in 1886 but peace came later."],
          ["M", "Ibadan's form of government in the nineteenth century is best described as a", "military republic", "sacred monarchy", "caliphate", "colony", "War chiefs led it without a king."],
          ["H", "The most important long-term result of the Yoruba wars was that they", "gave the British an opening to take control of Yorubaland", "restored the power of the Alaafin", "ended Christian missions", "united the Yoruba under Ibadan", "The British came in as peacemakers."],
          ["H", "The Ekiti and Ijesa formed the Ekitiparapo mainly to", "free themselves from Ibadan's rule", "attack Dahomey", "restore Old Oyo", "capture Lagos", "They resented Ibadan's resident agents."],
          ["H", "Competition for routes to the coast was a cause of the wars because the routes gave access to", "firearms and trade goods", "gold mines", "the Sahara", "Benin's palace", "Guns decided battles."],
        ],
      },
      {
        week: 4,
        title: "The British conquest of the coast and the delta",
        subtopics: ["The scramble for Africa", "Lagos", "Jaja of Opobo and Nana of Itsekiri", "The methods of conquest"],
        objectives: ["Explain the scramble for Africa and the Berlin Conference", "Narrate the British takeover of Lagos", "Narrate the removal of Jaja and Nana", "Identify the methods used by the British"],
        lesson: {
          title: "The Loss of Independence on the Coast",
          summary: "Explain how Britain took control of Lagos and the Niger Delta.",
          minutes: 40,
          notes: `## The scramble for Africa
In the last quarter of the nineteenth century European powers rushed to seize African territory.
**Reasons:** raw materials and markets for industry; investment; national prestige and rivalry; strategic bases; the wish to "civilise"; and new means — **quinine**, **steamships**, the **telegraph** and the **Maxim gun**.
At the **Berlin West Africa Conference (1884–85)**, called by the German chancellor **Bismarck**, the powers agreed rules for claiming territory: a power must show "**effective occupation**" and notify the others. Britain's claim to the **Niger** area was recognised. No African was present.

## Lagos
- in **Lagos**, **Kosoko** had driven out his uncle **Akitoye** in 1845; Kosoko was a slave trader, and Akitoye appealed to the British at Badagry
- in **1851** Consul **Beecroft** and the navy **bombarded Lagos**; Kosoko fled; Akitoye was restored and signed an anti-slave-trade treaty
- British influence grew; in **1861** **Oba Dosunmu (Docemo)** was pressed, under the guns of a warship, to sign the **Treaty of Cession** — Lagos became a **British colony**
- reasons given: ending the slave trade; real reasons included controlling trade with the Yoruba interior

## Jaja of Opobo
- born in Igboland, sold as a slave to Bonny, he rose to head the **Anna Pepple House**; after a civil war he founded **Opobo** in **1869**
- he controlled the palm-oil markets of the hinterland and even **shipped oil directly to England**
- he signed a treaty of protection in 1884 only after the clause on **free trade** was removed
- when British firms demanded direct access to his markets, he refused
- in **1887** Acting Consul **Harry Johnston** invited him aboard a gunboat for talks under promise of safe conduct, then **arrested** him; he was tried at Accra and **exiled to the West Indies**; he died in 1891 on the way home

## Nana Olomu of Itsekiri
- "Governor of the Benin River", a wealthy palm-oil trader with his base at **Ebrohimi**
- accused of obstructing trade, he was attacked by a British naval force in **1894**; Ebrohimi was taken after stiff resistance; Nana was exiled to the Gold Coast

## King Koko of Nembe (Brass)
After the **Akassa raid** on the Royal Niger Company in 1895, the British destroyed **Nembe**.

## The Ijebu
The **Ijebu** had closed their roads to traders and missionaries; a British expedition defeated them in **1892** — a warning to other Yoruba states.

## The protectorates
**Oil Rivers Protectorate** (1885) → **Niger Coast Protectorate** (1893) → **Protectorate of Southern Nigeria** (1900).

## Methods of conquest
1. **treaties** of "protection" — often misunderstood or signed under pressure
2. **gunboat diplomacy** — threats and bombardment from warships
3. **deportation** of rulers who resisted
4. **divide and rule** — using rivalries between states and within royal families
5. **military expeditions** with superior weapons
6. using **traders, consuls and missionaries** as agents

## Why African states lost
inferior weapons; disunity; trust in treaties; British control of the sea.`,
          examples: `**Example 1.** When did Lagos become a British colony? *Answer:* **1861**.

**Example 2.** Who arrested and deported Jaja? *Answer:* **Harry Johnston**, in 1887.

**Example 3.** What did the Berlin Conference require for a valid claim? *Answer:* **Effective occupation**.`,
        },
        questions: [
          ["E", "Lagos became a British colony in", "1861", "1851", "1900", "1914", "Oba Dosunmu signed the Treaty of Cession."],
          ["E", "The ruler of Opobo deported by the British in 1887 was", "Jaja", "Nana", "Koko", "Kosoko", "He was sent to the West Indies."],
          ["E", "The conference that set the rules for the partition of Africa was held in", "Berlin", "London", "Paris", "Lisbon", "It met in 1884–85."],
          ["M", "The British bombarded Lagos in 1851 and removed", "Kosoko", "Akitoye", "Dosunmu", "Ovonramwen", "Akitoye was restored in his place."],
          ["M", "The Itsekiri leader whose base at Ebrohimi was attacked in 1894 was", "Nana Olomu", "Jaja", "King Pepple", "Eyo Honesty", "He was exiled to the Gold Coast."],
          ["M", "The British official who tricked Jaja aboard a gunboat was", "Harry Johnston", "John Beecroft", "George Goldie", "Frederick Lugard", "He had promised safe conduct."],
          ["M", "The Yoruba state defeated by a British expedition in 1892 was", "Ijebu", "Ibadan", "Egba", "Oyo", "It had closed its roads to trade."],
          ["H", "Jaja's real offence in British eyes was that he", "kept European firms out of the hinterland markets he controlled", "sold slaves", "attacked Lagos", "refused Christianity", "British traders wanted direct access."],
          ["H", "'Effective occupation', agreed at Berlin, encouraged European powers to", "conquer and administer the territories they claimed", "leave Africa", "end all treaties", "share colonies equally", "A paper claim was no longer enough."],
          ["H", "The use of warships to threaten or bombard coastal rulers is known as", "gunboat diplomacy", "indirect rule", "the trust system", "legitimate trade", "It was used at Lagos in 1851 and 1861."],
        ],
      },
      {
        week: 5,
        title: "The British conquest of Benin, the north and the south-east",
        subtopics: ["The fall of Benin", "Lugard and the conquest of the north", "The Aro expedition and the south-east", "The protectorates of 1900"],
        objectives: ["Narrate the fall of Benin in 1897", "Describe Lugard's conquest of the north", "Describe the conquest of the south-east", "Explain the creation of the protectorates in 1900"],
        lesson: {
          title: "The Conquest of the Interior",
          summary: "Explain how Britain conquered Benin, the Sokoto Caliphate, Borno and Igboland.",
          minutes: 40,
          notes: `## The fall of Benin (1897)
- **Oba Ovonramwen** had signed a treaty in 1892 (the Gallwey Treaty), but continued to control trade and close markets when he chose
- in January **1897**, Acting Consul-General **James Phillips** set out for Benin with a party, though told the Oba could not receive visitors during an important festival; the party was **ambushed** and most were killed
- in February a **punitive expedition** of about 1,200 men captured Benin City, which was **burned**; thousands of bronzes and ivories were **looted**
- several chiefs were executed; **Ovonramwen** was tried and **exiled to Calabar**
- the kingdom was placed under a British Resident and a council of chiefs

## The north
### Before 1900
The **Royal Niger Company** had treaties with some emirs and, in **1897**, defeated **Bida (Nupe)** and **Ilorin**. To guard against the French, the **West African Frontier Force (WAFF)** was raised in **1897–98** under **Frederick Lugard**.

### 1 January 1900
The British government took over from the company. At **Lokoja** Lugard raised the Union Jack and proclaimed the **Protectorate of Northern Nigeria**, with himself as **High Commissioner**.

### The campaigns
- **Kontagora** and **Bida** (1901); **Yola** (1901); **Bauchi** and **Borno** (1902) — Borno, lately ruled by **Rabih**, accepted British rule under a restored Shehu
- **Kano** fell in **February 1903**; **Sokoto** in **March 1903**
- **Sultan Attahiru I** left Sokoto and made a fighting withdrawal eastwards with many followers; he was killed at the **second battle of Burmi (July 1903)**
- Lugard installed a new Sultan and promised **not to interfere with the Muslim religion**
- the **Satiru rising (1906)** near Sokoto was crushed

### Why the caliphate fell
- the **Maxim gun** and artillery against cavalry and old muskets
- the emirates fought **separately**
- some emirs preferred to submit and keep their thrones
- African soldiers (Hausa, Yoruba and others) made up most of the British force

## The south-east
There were no large kingdoms to defeat in one battle; conquest was piecemeal.
- the **Aro Expedition (1901–02)**: the British blamed the **Aro** and their oracle, **Ibini Ukpabi**, for slave dealing and blocking trade; Arochukwu was taken and the oracle destroyed
- many "patrols" followed for years — against the **Ekumeku** movement among the western Igbo (1898–1910), and in Ezza, Afikpo and the Ibibio area
- **Dr Stewart's** death in 1905 led to the Ahiara expedition

## The Tiv and the Middle Belt
Resistance continued in parts until after 1906.

## The three territories in 1900
1. the **Colony and Protectorate of Lagos**
2. the **Protectorate of Southern Nigeria** (from the Niger Coast Protectorate and company lands in the south)
3. the **Protectorate of Northern Nigeria**
In **1906** Lagos was merged with Southern Nigeria.

## Colony and protectorate
A **colony** was annexed territory whose people were British subjects; a **protectorate** was territory under British "protection", in theory keeping its rulers — in practice equally controlled.`,
          examples: `**Example 1.** Who was exiled after the fall of Benin? *Answer:* **Oba Ovonramwen**.

**Example 2.** Where and when was the Protectorate of Northern Nigeria proclaimed? *Answer:* At **Lokoja**, on **1 January 1900**.

**Example 3.** Which oracle was destroyed in 1902? *Answer:* **Ibini Ukpabi** at Arochukwu.`,
        },
        questions: [
          ["E", "The first High Commissioner of Northern Nigeria was", "Frederick Lugard", "George Goldie", "Hugh Clifford", "Ralph Moor", "He took office on 1 January 1900."],
          ["E", "Kano and Sokoto fell to the British in", "1903", "1897", "1914", "1861", "Kano fell in February and Sokoto in March."],
          ["E", "The British expedition of 1901–02 in the south-east was directed against the", "Aro", "Ijebu", "Itsekiri", "Nupe", "Their oracle was destroyed."],
          ["M", "The Protectorate of Northern Nigeria was proclaimed at", "Lokoja", "Kaduna", "Zungeru", "Kano", "The flag was raised on 1 January 1900."],
          ["M", "The Sultan who resisted the British and died at Burmi was", "Attahiru I", "Muhammad Bello", "Abdullahi", "Aliyu", "He was killed in July 1903."],
          ["M", "The force raised in 1897–98 to defend British claims in the north was the", "West African Frontier Force", "Royal Niger Constabulary", "Lagos Police", "King's African Rifles", "Lugard commanded it."],
          ["M", "The resistance movement among the western Igbo was the", "Ekumeku", "Satiru", "Ekitiparapo", "Adubi", "It lasted from 1898 to about 1910."],
          ["H", "The Sokoto Caliphate fell quickly mainly because", "its emirates fought separately against superior weapons", "it had no cavalry", "its people welcomed the British", "it had no leaders", "The Maxim gun decided the battles."],
          ["H", "The conquest of Igboland took many years because", "there was no central authority whose defeat would end resistance", "the British had no soldiers", "the Aro were allies of the British", "the area had no trade", "Each community had to be subdued in turn."],
          ["H", "Lugard promised the northern emirs that the British would not interfere with", "the Muslim religion", "the slave trade", "taxation", "the appointment of emirs", "This promise shaped later policy on missions and schools."],
        ],
      },
      {
        week: 6,
        title: "Nigerian resistance to British conquest",
        subtopics: ["Forms of resistance", "Armed resistance", "Diplomatic and other resistance", "Reasons for failure and significance"],
        objectives: ["Identify the forms of resistance to British conquest", "Give examples of armed resistance", "Give examples of diplomatic and passive resistance", "Explain why resistance failed and why it matters"],
        lesson: {
          title: "They Did Not Give In Easily",
          summary: "Describe how Nigerian peoples resisted British conquest.",
          minutes: 40,
          notes: `## Not a willing surrender
It is wrong to think that Nigerian peoples simply accepted colonial rule. Rulers and ordinary people **resisted** in many ways to defend their **independence, trade, land and religion**.

## Forms of resistance
### 1. Armed resistance
- **Kosoko** defended Lagos against the British navy in 1851
- the **Ijebu** fought at the Yemoji river in 1892
- **Nana Olomu** defended **Ebrohimi** with cannon and stockades in 1894
- the men of **Brass** under **King Koko** attacked **Akassa** in 1895
- **Benin** ambushed Phillips's party and resisted the 1897 expedition; chief **Ologbosere** continued guerrilla war until 1899
- the **Nupe** and **Ilorin** fought the Royal Niger Company in 1897
- the emirs of **Kontagora**, **Yola**, **Kano** and **Sokoto** fought Lugard's forces, 1901–03; **Attahiru I** died fighting at **Burmi**
- the **Aro** resisted the 1901–02 expedition
- the **Ekumeku** of the western Igbo waged a long **guerrilla** struggle (1898–1910)
- the **Tiv**, **Ezza** and others resisted for years
- **Satiru** (1906): a religiously inspired rising near Sokoto

### 2. Diplomatic resistance
- **Jaja of Opobo** insisted on removing the free-trade clause from his treaty and sent a delegation to London to state his case
- **Ovonramwen** and other rulers tried to delay or limit British demands by negotiation
- the **Egba** kept their independence by treaty until **1914**
- some rulers played one European power against another

### 3. Withdrawal (hijra)
**Sultan Attahiru** chose to leave rather than live under non-Muslim rule; many followers went with him, and some travelled on to the Sudan.

### 4. Passive and later resistance
- refusal to pay taxes or supply labour; flight from villages
- **Iseyin–Okeiho rising (1916)** and the **Egba (Adubi) rising (1918)** against forced labour and taxes
- the **Aba Women's War (1929)**
- petitions, newspapers and the independent African churches

## Collaboration
Some rulers **cooperated** with the British — to defeat a local rival, to keep their thrones, or because they judged resistance hopeless. This was also a strategy for survival, not simply betrayal.

## Why resistance failed
1. **superior weapons**: the Maxim gun, artillery and repeating rifles against spears, bows and muzzle-loading guns
2. **disunity**: states fought alone; old rivalries prevented alliances
3. Britain **controlled the sea** and the supply of arms
4. the British used **African soldiers** and carriers
5. better organisation, communication and resources
6. some rulers did not at first realise that the British meant permanent rule

## Significance
- resistance showed that Nigerians **valued their freedom**
- it forced the British to rule through local institutions in many areas
- the resisters became **heroes** who inspired later nationalists
- memory of resistance is part of Nigeria's heritage.`,
          examples: `**Example 1.** Name two rulers who resisted by arms. *Answer:* **Nana Olomu** and **Sultan Attahiru I**.

**Example 2.** What form of resistance did the Ekumeku use? *Answer:* **Guerrilla warfare**.

**Example 3.** Give one reason resistance failed. *Answer:* **Superior British weapons** (or disunity).`,
        },
        questions: [
          ["E", "The weapon that gave the British a great advantage was the", "Maxim gun", "bow and arrow", "spear", "cutlass", "It fired rapidly and continuously."],
          ["E", "The ruler who fought the British at Ebrohimi was", "Nana Olomu", "Jaja", "Dosunmu", "Akitoye", "He was a wealthy Itsekiri trader."],
          ["E", "The Yoruba kingdom that kept its independence by treaty until 1914 was", "Egba", "Ijebu", "Oyo", "Ekiti", "Its capital is Abeokuta."],
          ["M", "The Benin chief who continued guerrilla resistance until 1899 was", "Ologbosere", "Ovonramwen", "Iyase", "Ewuare", "He was eventually captured and executed."],
          ["M", "The rising near Sokoto in 1906 took place at", "Satiru", "Burmi", "Bida", "Zungeru", "It was crushed by the British."],
          ["M", "Sultan Attahiru's decision to leave Sokoto rather than live under British rule is an example of", "withdrawal", "collaboration", "gunboat diplomacy", "indirect rule", "It followed the idea of hijra."],
          ["M", "The Egba rising of 1918 against taxes and forced labour is known as the", "Adubi rising", "Ekumeku", "Akassa raid", "Kiriji War", "It was suppressed by troops."],
          ["H", "A major reason for the failure of Nigerian resistance was that", "the states fought separately instead of uniting", "the British had no African soldiers", "Nigerians had better weapons", "the rulers did not care", "Old rivalries prevented alliances."],
          ["H", "Rulers who cooperated with the British often did so in order to", "keep their thrones or defeat local rivals", "end their own states", "spread Christianity", "abolish trade", "It was a strategy for survival."],
          ["H", "The widespread resistance to conquest is historically significant because it", "shows that Nigerians valued their independence and later inspired nationalists", "proves colonial rule was welcomed", "ended British interest in Nigeria", "united all the states before 1900", "Resisters became national heroes."],
        ],
      },
    ],
  },
  {
    classCode: "JSS2",
    term: 3,
    topics: [
      {
        week: 1,
        title: "The amalgamation of 1914",
        subtopics: ["The territories before 1914", "Reasons for amalgamation", "The amalgamation and its features", "Effects of amalgamation"],
        objectives: ["Describe the British territories before 1914", "Explain the reasons for amalgamation", "Describe how the amalgamation was carried out", "State the effects of amalgamation"],
        lesson: {
          title: "The Making of Nigeria",
          summary: "Explain why and how Northern and Southern Nigeria were joined in 1914.",
          minutes: 40,
          notes: `## Before 1914
- **1900**: Colony and Protectorate of **Lagos**; Protectorate of **Southern Nigeria**; Protectorate of **Northern Nigeria**
- **1906**: Lagos was merged with Southern Nigeria as the **Colony and Protectorate of Southern Nigeria**
- the two remaining territories had separate governments, laws, railways and budgets

## The name
"**Nigeria**" (from the River **Niger**) was suggested by **Flora Shaw**, a journalist of *The Times*, in **1897**; she later married Lugard.

## Reasons for amalgamation
1. **economic**: the North could not pay for its own administration and depended on a **grant from Britain**; the South had a **surplus** from customs duties on trade. Joining them would let the South's revenue support the North.
2. **railways**: the two governments had built competing lines; a single administration would coordinate **transport** to the sea
3. **administrative convenience**: one government would be cheaper and avoid duplication
4. the North had **no coastline**; it needed access to southern ports
5. to create a **larger market** and encourage the export of raw materials
The decision was made for **British convenience**; **Nigerians were not consulted**.

## The amalgamation
- **Sir Frederick Lugard** returned from Hong Kong in 1912 to carry it out
- on **1 January 1914** the **Colony and Protectorate of Nigeria** came into being, with Lugard as **Governor-General**
- the capital was **Lagos**

## Features
- the North and the South remained **separate provinces**, each under a **Lieutenant-Governor** (at **Kaduna** and **Lagos**; the East later had Enugu)
- some departments were unified: **railways, army, audit, treasury, posts and telegraphs, judiciary**
- others stayed separate: education, police, agriculture, health
- a **Nigerian Council** was set up — 36 members, mostly officials with a few chiefs; it was only **advisory** and met rarely
- the Legislative Council continued to make laws for **Lagos Colony only**
- Lugard extended **indirect rule** to the South

## Effects
**Positive**
- the birth of **Nigeria** as one country — one of the largest in Africa
- a large internal market; movement of people and goods
- common currency, railways and services
- Nigerians from different areas met — in the civil service, army and towns — a basis for later **nationalism**
**Negative**
- it was a union of **administration**, not of **peoples**: North and South continued to develop **separately**
- different systems of education and law widened the gap; the South advanced faster in Western education
- **mutual suspicion** between regions — later a problem for national unity
- Nigerians had no say

## 1939
Governor **Bernard Bourdillon** divided the South into the **Western** and **Eastern** Provinces, giving three units — the future regions.`,
          examples: `**Example 1.** On what date were North and South amalgamated? *Answer:* **1 January 1914**.

**Example 2.** Who carried out the amalgamation? *Answer:* **Sir Frederick Lugard**.

**Example 3.** What was the main economic reason? *Answer:* To use the **South's surplus revenue** to support the North.`,
        },
        questions: [
          ["E", "The amalgamation of Northern and Southern Nigeria took place in", "1914", "1900", "1906", "1960", "It was on 1 January."],
          ["E", "The amalgamation was carried out by", "Frederick Lugard", "Hugh Clifford", "Arthur Richards", "John Macpherson", "He became Governor-General."],
          ["E", "The name 'Nigeria' was suggested by", "Flora Shaw", "Mary Slessor", "Queen Victoria", "George Goldie", "She was a journalist of The Times."],
          ["M", "The main reason for the amalgamation was", "economic", "religious", "cultural", "military", "The South's revenue was to support the North."],
          ["M", "In 1906 the Colony of Lagos was merged with", "the Protectorate of Southern Nigeria", "the Protectorate of Northern Nigeria", "the Gold Coast", "Cameroon", "This left two territories."],
          ["M", "The advisory body set up by Lugard in 1914 was the", "Nigerian Council", "House of Representatives", "Legislative Assembly", "Privy Council", "It met rarely and had little power."],
          ["M", "The capital of Nigeria after the amalgamation was", "Lagos", "Kaduna", "Lokoja", "Calabar", "Kaduna was the northern headquarters."],
          ["H", "The amalgamation is described as a union of administration rather than of peoples because", "North and South continued to be governed and developed separately", "the two had different currencies", "there was no Governor-General", "the railways were never joined", "Nigerians were not brought together politically."],
          ["H", "A long-term negative effect of the way amalgamation was done was", "suspicion and uneven development between North and South", "the end of trade", "the loss of the railways", "the abolition of chiefs", "The gap in education widened."],
          ["H", "The fact that Nigerians were not consulted about the amalgamation shows that it was done mainly", "for British administrative and economic convenience", "at the request of the emirs", "to promote democracy", "to end indirect rule", "Colonial interests decided the matter."],
        ],
      },
      {
        week: 2,
        title: "Indirect rule",
        subtopics: ["Meaning and reasons", "Indirect rule in the north", "Indirect rule in the west and the east", "Assessment of indirect rule"],
        objectives: ["Explain the meaning of and reasons for indirect rule", "Describe how it worked in the north", "Explain its partial success in the west and failure in the east", "Assess its merits and demerits"],
        lesson: {
          title: "Ruling through the Chiefs",
          summary: "Explain the system of indirect rule and how it worked in different parts of Nigeria.",
          minutes: 40,
          notes: `## Meaning
**Indirect rule** was the British system of governing the people **through their own traditional rulers and institutions**, under the supervision of British officials. It was developed in Northern Nigeria by **Lord Lugard**, who explained it in his book *The Dual Mandate in British Tropical Africa* (1922).

## Reasons
- **shortage of British staff** for so large a territory
- **lack of money** — it was a cheap system
- **poor communications** and a difficult climate
- the existence of a **well-organised system** in the emirates
- it would reduce resistance: people would obey their own rulers
- it had worked in **India** and **Uganda**
- the language barrier

## The structure
- **Governor** → **Lieutenant-Governor** → **Resident** (province) → **District Officer** (division) → the **Native Authority**
- the **Native Authority**: the paramount ruler and his council
- **Native Courts**: tried cases by local law
- **Native Treasury**: kept part of the taxes for local salaries and works
- the British official was to **advise**; in practice he controlled

## In the north — success
- the **emirs** already had power to make laws, **collect taxes**, keep courts (alkali) and prisons
- people were used to obeying the emir and paying tax
- Islam taught respect for authority
- the British simply stood behind the emir
- result: it worked smoothly — but it **kept out Western education and missions**, and made the emirs more powerful and less accountable than before

## In the west — partial success
- the **Obas** existed, but were **constitutional** rulers checked by chiefs; they had not levied **direct tax**
- the British raised the **Alaafin of Oyo** above other rulers and gave Obas powers they had not had
- many **educated Yoruba** criticised the system
- **direct taxation** from 1916–18 led to the **Iseyin–Okeiho rising (1916)** and the **Egba (Adubi) rising (1918)**

## In the east — failure
- most Igbo and Ibibio communities had **no chiefs**
- the British created **warrant chiefs** — men given a certificate (warrant) to act as chiefs and sit in Native Courts; many were not respected, and some were **corrupt and oppressive**, together with court clerks and messengers
- when **direct taxation** of men was introduced (1928) and a count of women and property suggested that **women would be taxed**, the women rose in protest
- the **Aba Women's War (1929)** began at **Oloko** when **Nwanyeruwa** was asked to count her goods; tens of thousands of women across Owerri and Calabar provinces attacked Native Courts and warrant chiefs' compounds; troops fired, killing about **fifty women**
- afterwards the warrant-chief system was abandoned and councils based on local practice were tried

## Merits
cheap; preserved traditional institutions; trained rulers in modern administration; maintained order.

## Demerits
- **excluded the educated elite** from government
- made rulers **autocratic**, answerable to the British rather than the people
- kept regions apart and **slowed national unity**
- delayed education and progress in the north
- imposed chiefs where none had existed.`,
          examples: `**Example 1.** Define indirect rule. *Answer:* Governing people **through their traditional rulers** under British supervision.

**Example 2.** Why did it fail in the east? *Answer:* There were **no traditional chiefs**; the appointed **warrant chiefs** were rejected.

**Example 3.** What triggered the Aba Women's War? *Answer:* Fear that **women would be taxed**.`,
        },
        questions: [
          ["E", "The system of governing people through their traditional rulers is called", "indirect rule", "direct rule", "assimilation", "apartheid", "Lugard developed it in the north."],
          ["E", "The Aba Women's War took place in", "1929", "1914", "1945", "1903", "It began at Oloko."],
          ["E", "Men appointed by the British as chiefs in Igboland were called", "warrant chiefs", "emirs", "Obas", "district heads", "They were given certificates of authority."],
          ["M", "Indirect rule was most successful in", "the north", "the east", "Lagos Colony", "the delta", "The emirate system was already centralised."],
          ["M", "Lugard explained his system in the book", "The Dual Mandate", "Things Fall Apart", "The History of the Yorubas", "Travels in the Interior of Africa", "It was published in 1922."],
          ["M", "The British officer in charge of a province was the", "Resident", "Governor", "District Head", "Alkali", "He supervised the Native Authorities."],
          ["M", "The woman whose protest at Oloko sparked the 1929 rising was", "Nwanyeruwa", "Funmilayo Ransome-Kuti", "Margaret Ekpo", "Queen Amina", "She was asked to count her property."],
          ["H", "Indirect rule was only partly successful in Yorubaland because", "the Obas were not absolute rulers and had not levied direct tax", "there were no Obas", "the Yoruba were Muslims", "there were no courts", "The British gave them powers they had not held."],
          ["H", "The educated elite opposed indirect rule mainly because it", "shut them out of government in favour of chiefs", "paid them too little", "banned newspapers", "forced them to farm", "They wanted a share in ruling."],
          ["H", "A major long-term weakness of indirect rule for Nigeria as a whole was that it", "kept the regions apart and delayed national unity", "abolished all chiefs", "ended taxation", "spread education equally", "Each area developed along separate lines."],
        ],
      },
      {
        week: 3,
        title: "The colonial economy",
        subtopics: ["Aims of colonial economic policy", "Transport and communication", "Cash crops and mining", "Currency, banking, taxation and trade"],
        objectives: ["State the aims of colonial economic policy", "Describe the development of transport and communication", "Identify the cash crops and minerals exploited", "Explain colonial currency, banking, taxation and trade"],
        lesson: {
          title: "An Economy for Export",
          summary: "Describe how the Nigerian economy was organised under colonial rule.",
          minutes: 40,
          notes: `## Aims
Colonial economic policy was designed chiefly to serve **Britain**:
- to obtain **raw materials** for British factories
- to provide a **market** for British manufactured goods
- to make the colony **pay for its own administration**
Nigeria was to produce what it did not consume and consume what it did not produce.

## Transport and communication
- **railways**: the Lagos line began in **1896**, reached **Ibadan** in **1901**, **Jebba**, and **Kano** in **1911–12**; the eastern line ran from **Port Harcourt** to **Enugu** (**1916**) and on to Kaduna (1926) and Jos. The lines ran from **producing areas to the ports** — not to link Nigerians with each other.
- **ports**: Lagos (Apapa), **Port Harcourt** (founded 1912–13)
- **roads** as feeders to the railway; motor lorries from the 1920s
- **telegraph, post and later telephone**
- built largely with **forced or cheap labour** and local taxes

## Cash crops
Farmers were encouraged — by taxes and prices — to grow crops for **export**:
| Area | Crop |
|---|---|
| **west** | **cocoa**, palm kernels, kola |
| **east** | **palm oil and kernels** |
| **mid-west** | **rubber**, timber |
| **north** | **groundnuts**, **cotton**, hides and skins |
The Kano **groundnut pyramids** became famous. Production remained in the hands of **small African farmers**; unlike in East Africa, European plantations were not allowed on a large scale.
**Effects:** income for farmers and new towns; but **neglect of food crops**, dependence on world prices, and little processing at home.

## Mining
- **tin** on the **Jos Plateau** (from 1904) — by foreign companies
- **coal** at **Enugu** (discovered 1909, mined from 1915) — for the railway
- gold, limestone; **petroleum** was found at **Oloibiri** in **1956**

## Currency and banking
- British coins replaced cowries and manillas; the **West African Currency Board** (1912) issued the West African pound
- the **Bank of British West Africa** (1894) and later Barclays — they lent mainly to European firms; African banks arose from the 1930s (e.g. National Bank, 1933)

## Taxation
- **direct tax** forced people to earn cash — by growing export crops or working for wages; it caused protests
- **customs duties** were the main revenue

## Trade
- dominated by big European firms: the **United Africa Company (UAC, 1929)**, John Holt, CFAO, SCOA, Paterson Zochonis; **Lebanese** traders in the middle; Africans mainly as small buyers and retailers
- firms combined to **fix low prices** for produce (causing the **cocoa hold-up of 1937–38**)
- **Marketing Boards** (from the 1940s) bought crops at fixed prices and kept large surpluses

## Industry
Very little manufacturing was encouraged; local **crafts declined** in the face of cheap imports.

## Assessment
**Gains:** modern transport, money economy, new crops, towns, some employment.
**Losses:** an economy **dependent on exporting raw materials**; profits sent abroad; uneven development; Nigerians excluded from big business.`,
          examples: `**Example 1.** What were the two main aims of the colonial economy? *Answer:* To supply **raw materials** to Britain and provide a **market** for its goods.

**Example 2.** Name the chief cash crop of the west and of the north. *Answer:* **Cocoa**; **groundnuts** (and cotton).

**Example 3.** Where was coal mined? *Answer:* **Enugu**.`,
        },
        questions: [
          ["E", "The main cash crop of western Nigeria in the colonial period was", "cocoa", "groundnuts", "cotton", "rubber", "It was grown by small farmers."],
          ["E", "Tin was mined on the", "Jos Plateau", "Udi Hills", "Mambilla Plateau", "Obudu Plateau", "Foreign companies ran the mines."],
          ["E", "Coal was mined at", "Enugu", "Jos", "Kano", "Lagos", "It supplied the railway."],
          ["M", "The railway from Lagos reached Kano in about", "1911–12", "1896", "1926", "1945", "It then carried groundnuts to the coast."],
          ["M", "The largest European trading company in colonial Nigeria, formed in 1929, was the", "United Africa Company", "Royal Niger Company", "Lagos Stores", "British Cotton Growing Association", "It dominated the import and export trade."],
          ["M", "The body that issued currency in British West Africa from 1912 was the", "West African Currency Board", "Central Bank of Nigeria", "Bank of England", "Marketing Board", "It issued the West African pound."],
          ["M", "The chief export crop of northern Nigeria was", "groundnuts", "cocoa", "palm oil", "rubber", "The Kano pyramids became famous."],
          ["H", "Colonial railways ran from the interior to the ports mainly in order to", "carry export produce and minerals to the sea", "link Nigerian towns with each other", "promote tourism", "move troops only", "The economy was organised for export."],
          ["H", "Direct taxation helped the colonial economy by", "forcing people to grow cash crops or work for wages", "ending the use of money", "discouraging trade", "abolishing chiefs", "People needed cash to pay tax."],
          ["H", "A lasting weakness created by the colonial economy was", "dependence on the export of raw materials with little industry", "too many factories", "the absence of ports", "a surplus of food crops", "Manufacturing was not encouraged."],
        ],
      },
      {
        week: 4,
        title: "Social changes under colonial rule",
        subtopics: ["Western education", "Health services", "Urbanisation and new social classes", "Culture, religion and the press"],
        objectives: ["Describe the development of Western education", "Describe colonial health services", "Explain urbanisation and the rise of new social classes", "Describe changes in culture, religion and the press"],
        lesson: {
          title: "A Changing Society",
          summary: "Describe the social changes that took place in Nigeria under colonial rule.",
          minutes: 40,
          notes: `## Western education
- begun by **missions**: first school at **Badagry (1843)**; **CMS Grammar School, Lagos (1859)**; Methodist Boys' High School (1878); **Hope Waddell Institution, Calabar (1895)**
- the government at first only gave **grants** and inspected; the first Education Ordinance for Lagos was in **1882**
- government schools: **King's College, Lagos (1909)**; **Katsina College (1921–22)** for the north; **Queen's College (1927)**
- higher education: **Yaba Higher College (1932–34)** — trained assistants in medicine, engineering and teaching; **University College, Ibadan (1948)**, linked to the University of London
- **north–south gap**: missions were restricted in the Muslim emirates, so by the 1950s the south had far more schools and graduates
- content: reading, writing, arithmetic, religion, British history and geography — little about Africa; aimed at producing **clerks, teachers and catechists**
- **Nigerians' own efforts**: communities and individuals built schools; many went abroad to study

## Health
- hospitals and dispensaries by missions and government — first for Europeans and officials, later for the public
- campaigns against **smallpox**, **sleeping sickness**, **yaws** and **leprosy**; vaccination; sanitary inspectors
- pipe-borne water and drainage in some towns
- results: **lower death rates**, population growth — but services were concentrated in **towns**

## Urbanisation
- new towns grew at railway junctions, mines, ports and headquarters: **Kaduna, Jos, Enugu, Port Harcourt, Kafanchan, Minna**
- old cities expanded: **Lagos, Ibadan, Kano**
- "strangers' quarters" (**Sabon Gari**) appeared in northern towns
- people moved for **wage labour**, trade and schooling
- problems: overcrowding, slums, unemployment, crime

## New social classes
- an **educated elite**: lawyers, doctors, teachers, clerks, journalists — who became leaders of nationalism
- **wage workers**: railwaymen, miners, dock workers — who formed **trade unions**
- **traders and cash-crop farmers** with new wealth
- the standing of some **chiefs** rose under indirect rule; elsewhere elders lost authority to the young and educated

## Voluntary associations
**Ethnic and town unions** (e.g. Ibibio State Union, Igbo State Union, Egbe Omo Oduduwa) helped migrants, gave scholarships and built schools.

## Culture and religion
- spread of **Christianity** in the south and Middle Belt, and of **Islam**
- **English** became the official language and a link between peoples
- European dress, housing, names, sports (football), music and the cinema
- **monogamy** and the nuclear family encouraged among Christians
- some customs were suppressed: slavery, twin-killing, human sacrifice, trial by ordeal
- but also **loss of confidence in indigenous culture**; African religion, arts and history were looked down upon
- a **cultural revival** followed: African churches, African names and dress, studies of local history

## The press
Newspapers gave the elite a voice: *Lagos Weekly Record* (**John Payne Jackson**, 1891), *Lagos Daily News* (**Herbert Macaulay**), *West African Pilot* (**Nnamdi Azikiwe**, 1937), *Gaskiya Ta Fi Kwabo* (Hausa, 1939).`,
          examples: `**Example 1.** Which was the first university institution in Nigeria? *Answer:* **University College, Ibadan** (1948).

**Example 2.** Why did the north lag behind in Western education? *Answer:* **Missions were restricted** in the Muslim emirates.

**Example 3.** Name two new towns of the colonial period. *Answer:* **Kaduna and Port Harcourt** (also Enugu, Jos).`,
        },
        questions: [
          ["E", "University College, Ibadan, was founded in", "1948", "1932", "1960", "1909", "It was linked to the University of London."],
          ["E", "King's College, Lagos, was established in", "1909", "1859", "1948", "1927", "It was a government secondary school."],
          ["E", "Strangers' quarters in northern towns are called", "Sabon Gari", "Birni", "Tudun Wada only", "Oja Oba", "Southern migrants settled there."],
          ["M", "The college opened in 1921–22 to train northern teachers was", "Katsina College", "Yaba Higher College", "Hope Waddell Institution", "Achimota College", "Many northern leaders studied there."],
          ["M", "The West African Pilot was founded in 1937 by", "Nnamdi Azikiwe", "Herbert Macaulay", "Obafemi Awolowo", "Ernest Ikoli", "It became a leading nationalist newspaper."],
          ["M", "Colonial education aimed mainly at producing", "clerks, teachers and catechists", "engineers and scientists", "factory owners", "army generals", "It served the needs of government and missions."],
          ["M", "A new town that grew because of coal mining was", "Enugu", "Kano", "Benin", "Sokoto", "The railway linked it to Port Harcourt."],
          ["H", "The educated elite became leaders of nationalism mainly because they", "understood colonial government and resented exclusion from it", "were the richest farmers", "were traditional rulers", "were foreigners", "Education gave them the tools to challenge it."],
          ["H", "The educational gap between north and south resulted chiefly from", "the restriction of Christian missions in the emirates", "a lack of children in the north", "the absence of railways", "the refusal of the south to share teachers", "Missions were the main providers of schools."],
          ["H", "Ethnic and town unions in colonial cities were important because they", "supported migrants and financed schools and scholarships", "replaced the government", "banned newspapers", "opposed education", "They provided welfare where the state did not."],
        ],
      },
      {
        week: 5,
        title: "The beginnings of nationalism",
        subtopics: ["Meaning and causes of nationalism", "Early nationalist activities", "Herbert Macaulay and the NNDP", "The Nigerian Youth Movement"],
        objectives: ["Explain the meaning and causes of nationalism", "Describe early nationalist activities", "Describe the work of Herbert Macaulay and the NNDP", "Describe the Nigerian Youth Movement"],
        lesson: {
          title: "The Awakening",
          summary: "Explain the rise of nationalism in Nigeria up to the Second World War.",
          minutes: 40,
          notes: `## Meaning
**Nationalism** is love of one's country and the desire to see it **free from foreign rule**. In Nigeria it meant the struggle of the people to take part in — and finally to control — their own government.

## Causes
**Internal**
- **loss of independence** and memory of resistance
- **exclusion of educated Nigerians** from government and senior posts; **racial discrimination** in pay, housing and hospitals
- **economic exploitation**: low produce prices, control of trade by foreign firms, **taxation**
- **land** and water-rate grievances
- the influence of **Western education** and **Christianity** — ideas of equality and justice
- the **press**
- growth of **towns** where people of different groups met
**External**
- the ideas of American and West Indian blacks: **Edward Blyden**, **Marcus Garvey**, **W.E.B. Du Bois** and the **Pan-African** movement
- the example of **India**
- the two **World Wars** (see next topic)

## Early nationalist activities
- **cultural nationalism**: educated Africans took African names and dress, studied their history; **African churches** broke from the missions
- **protests in Lagos**: against the **water rate (1908)**, land policies and the Seditious Offences Ordinance; the **People's Union** (1908) and the **Lagos branch of the Aborigines' Rights Protection Society**
- the **National Congress of British West Africa (NCBWA)**, founded in **Accra in 1920** by **J.E. Casely Hayford**, with Nigerian members; it asked for elected representatives, a West African university and an end to discrimination. Governor Clifford mocked it — but then granted the elective principle in **1922**.

## Herbert Macaulay and the NNDP
- **Herbert Macaulay** (1864–1946), a surveyor and grandson of Bishop Crowther, is called the "**father of Nigerian nationalism**"
- he defended the land rights of Lagos chiefs in the **Apapa land case** (Chief Oluwa, won before the Privy Council in 1921) and championed the deposed **Eleko (Oba Eshugbayi)**
- when the **Clifford Constitution (1922)** allowed the election of **four** members to the Legislative Council (three for Lagos, one for Calabar), he founded the **Nigerian National Democratic Party (NNDP) in 1923** — the **first political party** in Nigeria
- the NNDP won all the Lagos seats in 1923, 1928 and 1933
- weakness: it was largely confined to **Lagos**

## The Nigerian Youth Movement
- began as the **Lagos Youth Movement (1934)**, formed to protest against the low status of **Yaba Higher College**; renamed the **Nigerian Youth Movement (NYM)** in **1936**
- leaders: **Ernest Ikoli, Samuel Akinsanya, H.O. Davies, J.C. Vaughan**; later **Nnamdi Azikiwe** and **Obafemi Awolowo**
- it was the **first truly national** party, with branches across the country; it demanded self-government within the Commonwealth and opposed the **cocoa pool**
- it defeated the NNDP in the Lagos elections of **1938**
- it broke up after a quarrel in **1941** over the choice of a candidate (the **Ikoli–Akinsanya crisis**), which took on an ethnic colour; Azikiwe and many Igbo and Ijebu members left

## Other movements
the **West African Students' Union (WASU)** in London (1925, **Ladipo Solanke**); trade unions; the Nigerian Union of Teachers (1931).

## Features of early nationalism
moderate; led by the elite; centred in Lagos; sought reform rather than immediate independence.`,
          examples: `**Example 1.** Who is the father of Nigerian nationalism? *Answer:* **Herbert Macaulay**.

**Example 2.** Which was Nigeria's first political party? *Answer:* The **NNDP**, founded in 1923.

**Example 3.** Why was the NYM formed? *Answer:* It grew from protest against the low status of **Yaba Higher College**.`,
        },
        questions: [
          ["E", "The 'father of Nigerian nationalism' is", "Herbert Macaulay", "Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "He founded the NNDP."],
          ["E", "The first political party in Nigeria was the", "NNDP", "NYM", "NCNC", "NPC", "It was founded in 1923."],
          ["E", "The NNDP was founded in", "1923", "1914", "1936", "1944", "It followed the Clifford Constitution."],
          ["M", "The National Congress of British West Africa was founded in 1920 by", "Casely Hayford", "Marcus Garvey", "Ladipo Solanke", "Edward Blyden", "It met first in Accra."],
          ["M", "The Nigerian Youth Movement grew out of a protest over", "Yaba Higher College", "the water rate", "the cocoa pool", "the Aba riots", "It began as the Lagos Youth Movement in 1934."],
          ["M", "The Clifford Constitution allowed the election of how many members to the Legislative Council?", "four", "two", "ten", "twenty", "Three for Lagos and one for Calabar."],
          ["M", "The West African Students' Union in London was founded by", "Ladipo Solanke", "H.O. Davies", "Ernest Ikoli", "Samuel Akinsanya", "It was founded in 1925."],
          ["H", "The main weakness of the NNDP as a nationalist party was that it", "was largely confined to Lagos", "had no leader", "opposed elections", "was run by the British", "It had little following elsewhere."],
          ["H", "The Nigerian Youth Movement collapsed after 1941 mainly because of", "a leadership quarrel that took on an ethnic character", "a government ban", "the death of its founder", "lack of members", "The Ikoli–Akinsanya dispute split it."],
          ["H", "Early Nigerian nationalism before 1939 is best described as", "moderate and reformist, led by an educated elite", "a violent mass movement", "led by traditional rulers", "aimed at immediate independence", "It sought a share in government."],
        ],
      },
      {
        week: 6,
        title: "The Second World War and the rise of political parties",
        subtopics: ["Nigeria in the Second World War", "Effects of the war on nationalism", "Workers and radical nationalism", "The major political parties"],
        objectives: ["Describe Nigeria's part in the Second World War", "Explain how the war strengthened nationalism", "Describe the role of workers and radical movements", "Identify the major political parties and their leaders"],
        lesson: {
          title: "From Protest to Parties",
          summary: "Explain how the Second World War quickened nationalism and led to the formation of political parties.",
          minutes: 40,
          notes: `## Nigeria in the Second World War (1939–45)
- over **100,000 Nigerian soldiers** served in the Royal West African Frontier Force — in **East Africa** against the Italians and in **Burma** against the Japanese
- Nigeria supplied **tin, rubber, palm produce, groundnuts** and cash contributions; Enugu coal miners and Jos tin miners worked under pressure
- there were shortages, price controls and high prices

## Effects of the war on nationalism
1. **ex-servicemen** had fought beside Europeans and seen that they were ordinary men; they had seen other lands and returned with new skills, confidence — and few jobs
2. the **Atlantic Charter (1941)** of Churchill and Roosevelt promised "the right of all peoples to choose the form of government under which they will live"; nationalists demanded that it apply to Africa
3. Britain was **weakened**; the new superpowers — the **USA** and the **USSR** — opposed old-style colonialism
4. the **United Nations (1945)** upheld self-determination
5. **India** became independent in 1947
6. the **Labour Party** government in Britain (1945) was more sympathetic
7. economic hardship turned **workers and farmers** against the government
8. the **Fifth Pan-African Congress** (Manchester, 1945) demanded independence

## Workers and radical nationalism
- trade unions multiplied; the **Trades Union Congress** was formed in 1943
- the **general strike of 1945**, led by **Michael Imoudu**, involved tens of thousands of workers for about six weeks over the cost of living — it showed the power of mass action
- the **Zikist Movement (1946)** — young radicals who called for "positive action"; it was banned in 1950
- the **Enugu colliery shooting (November 1949)**: police killed **twenty-one** striking miners; anger swept the country
- women's protest in **Abeokuta** led by **Funmilayo Ransome-Kuti** (1947–48) against the taxation of women forced the Alake to abdicate temporarily

## The major political parties
### NCNC (1944)
The **National Council of Nigeria and the Cameroons** was formed in **August 1944** as a union of many organisations. **Herbert Macaulay** was president and **Nnamdi Azikiwe** secretary; Azikiwe became leader in 1946. It toured the country in 1946 against the Richards Constitution. It aimed to be national but came to draw its main support from the **East**.

### Action Group (1951)
Founded in **March 1951** by **Obafemi Awolowo**, growing out of the cultural society **Egbe Omo Oduduwa**. Well organised, with clear policies (free education). Its base was the **West**.

### NPC (1951)
The **Northern People's Congress** grew from a cultural body, **Jam'iyyar Mutanen Arewa** (1949). Leaders: **Sir Ahmadu Bello**, the Sardauna of Sokoto, and **Abubakar Tafawa Balewa**. Motto: "One North, one people". Its base was the **North**; it was close to the emirs.

### Others
- **NEPU** (1950) — **Aminu Kano**; radical, championed the northern commoners (talakawa)
- **United Middle Belt Congress (UMBC)** — **Joseph Tarka**
- **Bornu Youth Movement**, United National Independence Party, Dynamic Party

## A feature and a problem
The three big parties were each rooted in **one region and its majority ethnic group**. This **regionalism** shaped Nigerian politics for decades.`,
          examples: `**Example 1.** Give two ways the war strengthened nationalism. *Answer:* **Ex-servicemen** returned with new ideas; the **Atlantic Charter** promised self-government.

**Example 2.** Who led the 1945 general strike? *Answer:* **Michael Imoudu**.

**Example 3.** Match the leaders to their parties: Azikiwe, Awolowo, Ahmadu Bello. *Answer:* **NCNC, Action Group, NPC**.`,
        },
        questions: [
          ["E", "The NCNC was formed in", "1944", "1923", "1951", "1960", "Herbert Macaulay was its first president."],
          ["E", "The Action Group was led by", "Obafemi Awolowo", "Nnamdi Azikiwe", "Ahmadu Bello", "Aminu Kano", "It was founded in 1951."],
          ["E", "The leader of the Northern People's Congress was", "Ahmadu Bello", "Joseph Tarka", "Michael Imoudu", "H.O. Davies", "He was the Sardauna of Sokoto."],
          ["M", "The general strike of 1945 was led by", "Michael Imoudu", "Herbert Macaulay", "Ernest Ikoli", "Tafawa Balewa", "He was a railway workers' leader."],
          ["M", "The document of 1941 that promised peoples the right to choose their government was the", "Atlantic Charter", "Dual Mandate", "Berlin Act", "Treaty of Cession", "Nationalists said it should apply to Africa."],
          ["M", "The Enugu colliery shooting, in which twenty-one miners were killed, occurred in", "1949", "1929", "1945", "1953", "It caused nationwide anger."],
          ["M", "The radical northern party led by Aminu Kano was", "NEPU", "NPC", "UMBC", "AG", "It spoke for the talakawa."],
          ["H", "Ex-servicemen contributed to nationalism mainly because they", "returned with wider experience and frustrated expectations", "were given high posts", "remained abroad", "supported colonial rule", "They had fought for freedom elsewhere."],
          ["H", "The Action Group and the NPC both grew out of", "cultural organisations of particular ethnic or regional groups", "trade unions", "student unions abroad", "mission churches", "The Egbe Omo Oduduwa and Jam'iyyar Mutanen Arewa."],
          ["H", "A lasting problem created by the party system of the 1950s was", "regionalism, with each major party tied to one region", "the absence of leaders", "a single national party", "the banning of elections", "It encouraged ethnic rivalry in politics."],
        ],
      },
    ],
  },
];
