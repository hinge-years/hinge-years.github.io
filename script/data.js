/* Hinge Years: historical content.
   Meters are [a, b, c]; a = strength of the existing order, b = strength of the challengers,
   c = a third factor specific to the setting.
   Option fields: t title, bg background, m how it matters, e effects, f stances it fits, v stances it runs against. */
const SCENARIOS = [

/* ───────────── LONDON 1688 ───────────── */
{
  id: "london1688", year: "1688", place: "London", native: "", ink: "#a8591a",
  event: "The Glorious Revolution",
  tags: ["Constitutional monarchy", "Western Europe", "17th century"],
  intro: "England in 1688 is a Protestant kingdom with a Catholic king. James II came to the throne in 1685 with wide support. He then used his prerogative to suspend the laws that barred Catholics and Protestant Dissenters from office, enlarged the standing army, and placed Catholic officers in it. Across the Channel, Louis XIV ended the toleration of French Protestants in 1685, and tens of thousands of Huguenot refugees reached England with accounts of forced conversion. James's heirs are his Protestant daughters, Mary and Anne, until the queen gives birth to a son on June 10, 1688. Dates are those used in England at the time, ten days behind the calendar of the Dutch Republic and France.",
  why: "The settlement of 1689 placed the monarch under statute and made Parliament a permanent part of government. It is often described as bloodless, a description that holds only for England: the same change of ruler brought war to Ireland and Scotland.",
  meters: [
    { n: "James's authority", d: "The king's hold over the army, the church and officeholders." },
    { n: "Protestant opposition", d: "Cooperation between Whigs and Tories, two parties that normally distrust each other." },
    { n: "William's prospects", d: "The Dutch prince's ability to cross, land and stay: wind, Dutch finances, French distraction." }
  ],
  start: [62, 45, 40],
  ids: [
    { k: "a", n: "Whig merchant of the City", w: 1.1,
      d: "You trade in cloth and hold shares in overseas ventures. Since the crisis of 1679 to 1681 your party has argued that a Catholic king endangers Protestant religion and property, and that Parliament may alter the succession.",
      pos: "Any government needs the money and the goodwill of London's merchants. Whigs supply the argument that kings hold power on conditions.",
      fate: "Whig merchants prospered after 1689. They financed William's wars, helped found the Bank of England in 1694, and dominated politics for much of the next century." },
    { k: "b", n: "Tory Anglican clergyman", w: 1.1,
      d: "You have preached for years that subjects must never resist their king. You are equally sure the Church of England must keep its legal monopoly, and the king is now attacking it.",
      pos: "Tories are the king's natural supporters and hold most parish pulpits and county offices. If they withdraw obedience, James has few friends left.",
      fate: "Most Tory clergy accepted William as king in fact. About 400 refused the new oath and lost their livings as Nonjurors, among them Archbishop Sancroft and four of the six other bishops James had prosecuted." },
    { k: "c", n: "Dissenting tradeswoman", w: 0.7,
      d: "A Quaker who keeps a shop in Southwark. Under the old laws your meetings were raided and your goods seized. James's Declaration of Indulgence lets you worship openly for the first time.",
      pos: "Dissenters are perhaps one in twenty English people, concentrated in towns and trades. Both the king and the bishops are courting them in 1688, which gives their choice unusual weight.",
      fate: "Most Dissenters declined James's alliance. The Toleration Act of 1689 allowed Protestant Dissenters to worship legally and kept them out of public office until 1828. William Penn, a Quaker who backed James, was arrested several times after the change of ruler." },
    { k: "d", n: "Catholic courtier", w: 1.0,
      d: "Your family kept the old faith through a century of fines. Under James you hold a commission and a place at Whitehall Palace. Catholics are roughly one percent of the English population.",
      pos: "You are close to the king and can advise caution or boldness. Every visible Catholic appointment also strengthens his opponents' case.",
      fate: "Catholic officers lost their posts in 1689. Some followed James to France and Ireland. In Ireland, where Catholics were the majority, defeat in 1691 was followed by penal laws that restricted Catholic landholding, education and office for generations." },
    { k: "e", n: "Army officer", w: 1.2,
      d: "A Protestant career soldier in James's enlarged army of more than 30,000 men. You owe your promotion to the king and you watch Catholic officers promoted past you.",
      pos: "Whether the army fights decides whether there is a battle at all. A small group of officers, John Churchill among them, has been in secret contact with William.",
      fate: "Officers who changed sides, Churchill above all, rose under the new rulers. The Bill of Rights then declared a peacetime standing army illegal without Parliament's consent, and annual votes on army funding began." }
  ],
  chapters: [
    { date: "London, May to June 1688", h: "Seven bishops and a prince",
      txt: "James orders his Declaration of Indulgence, which suspends the laws against Catholics and Dissenters, to be read from every pulpit. Seven bishops petition against it and are sent to the Tower of London on a charge of seditious libel. On June 10 the queen bears a son, which promises a line of Catholic kings; rumor says the baby was smuggled into the bedchamber in a warming pan. On June 30 a London jury acquits the bishops, and bonfires burn across the city.",
      opts: [
        { t: "Join the invitation to William of Orange",
          bg: "On the night of the acquittal seven men, Whigs and Tories together, sent a coded letter to William, husband of James's daughter Mary and stadholder of the Dutch Republic, its highest officer and the commander of its army. They assured him that most of the country wanted a change and would rise if he landed with an army. William had asked for such a letter in April: he wanted English resources for the coalition against France.",
          m: "This turns domestic discontent into a foreign military intervention. It is treason, and it works only if the Dutch state decides the risk is worth an autumn crossing.",
          e: [-6, 10, 10], f: "ae", v: "d" },
        { t: "Petition and obey",
          bg: "Anglican teaching held that a subject could decline to carry out an unlawful command, and must then accept the penalty and never take arms. The seven bishops did exactly this. Their trial showed that passive disobedience by respected churchmen could humiliate the king in his own courts.",
          m: "This isolates James without civil war and keeps the opposition lawful. It offers no remedy if the king simply persists, backed by an army and a Catholic heir.",
          e: [-2, 6, -2], f: "b", v: "" },
        { t: "Support the king's toleration",
          bg: "James offered liberty of conscience to Catholics and Protestant Dissenters alike and planned a Parliament packed to repeal the penal laws. Some Dissenters, William Penn among them, worked for him. Historians disagree about his aim: some see a sincere believer in toleration, others a king building a Catholic absolutism on the French model.",
          m: "If Dissenters accept, the king gains a base outside the Church of England. The offer also asks them to trust a prerogative power that a later king could turn against them.",
          e: [8, -8, -4], f: "cd", v: "ab" }
      ],
      tide: "The invitation was sent on June 30. In September Louis XIV marched his army into the Rhineland, away from the Dutch border, and the Dutch States General approved William's expedition. James, alarmed at last, reversed many of his policies in October.",
      d: [-4, 6, 10] },
    { date: "Torbay and Salisbury, November 1688", h: "The Protestant wind",
      txt: "An easterly wind carries William's fleet down the Channel while holding the English navy in the Thames estuary. He lands at Torbay in Devon on November 5 with roughly 15,000 soldiers, a force assembled with Dutch public money. James marches a larger army to Salisbury. William waits at Exeter for the gentry to come in.",
      opts: [
        { t: "Go over to William",
          bg: "Defections began slowly, then reached the top. John Churchill, the king's ablest general, rode to William's camp on November 23, and Princess Anne left London days later. Risings in the north and midlands seized York and Nottingham. James, suffering repeated nosebleeds and unsure whom to trust, ordered a retreat.",
          m: "Each defection makes a battle less likely and William's victory cheaper. It also means the outcome is decided by English notables changing sides, which later let them describe an invasion as a rescue.",
          e: [-12, 8, 8], f: "ae", v: "d" },
        { t: "Stand with the king and fight",
          bg: "James's army outnumbered William's and his navy was intact. Loyal officers urged an advance. A battle on Salisbury Plain might have gone either way, and a royal victory would have looked like God's verdict, as the defeat of Monmouth's rebellion had in 1685.",
          m: "Fighting offers James his only route to keeping full power. It also risks a civil war with foreign armies on English soil, the outcome nearly everyone remembered from the 1640s and feared.",
          e: [12, -6, -8], f: "d", v: "a" },
        { t: "Demand a free Parliament and negotiation",
          bg: "Many Tories wanted William as a lever and nothing more. On November 17 a group of peers petitioned the king to call a free Parliament and treat with the prince. At a council of peers on November 27, James agreed to send commissioners. William's Declaration had named a free Parliament as his aim and made no claim to the kingship.",
          m: "A negotiated outcome could keep James as king under strict limits. It depends on James staying in England to bargain.",
          e: [4, 2, -6], f: "bc", v: "" }
      ],
      tide: "James retreated from Salisbury without a battle. His daughter Anne and his best general had left him, and northern towns declared for a free Parliament.",
      d: [-12, 6, 6] },
    { date: "London, December 1688 to February 1689", h: "An empty throne?",
      txt: "James sends his wife and son to France and flees on December 11, dropping the Great Seal into the Thames. Fishermen catch him in Kent; William lets him escape again on December 23. Anti-Catholic rioters burn chapels in London. A Convention, elected like a Parliament and lacking a king's summons, meets on January 22 to decide who rules.",
      opts: [
        { t: "Declare the throne vacant and offer it to William and Mary, with a statement of rights",
          bg: "Whigs argued that James had broken the contract between king and people. The Commons resolved that he had abdicated and that the throne was vacant. William let it be known he would serve neither as his wife's assistant nor as regent. On February 13 the two agreed to reign jointly, after hearing the Declaration of Rights: no suspending of laws, no taxes or peacetime army without Parliament, free elections and frequent Parliaments.",
          m: "This makes the monarch's title depend on Parliament's decision. The rights listed are mostly old claims, and a king who owes his title to them cannot easily ignore them.",
          e: [-10, 8, 6], f: "ace", v: "d" },
        { t: "Keep James as king in name under a regency",
          bg: "Many Tories could not accept that a throne could be vacant or a king deposed. They proposed that James remain king while William or Mary governed as regent, as if the king were incapable. The House of Lords defeated the regency plan by a handful of votes, 51 against and 48 or 49 in favor depending on the account.",
          m: "A regency keeps hereditary right intact and avoids admitting that subjects may remove a king. It also leaves a legal king in France with a claim to return.",
          e: [8, 0, -4], f: "b", v: "a" },
        { t: "Stay loyal to James and work for his return",
          bg: "Supporters of James, soon called Jacobites from the Latin form of his name, held that no assembly could unmake a king. James landed in Ireland with French troops in March 1689 and was defeated at the Boyne in July 1690. Jacobite risings recurred in Scotland until 1746.",
          m: "Loyalty preserves the principle of hereditary monarchy and the hopes of Catholics. In practice it ties James's cause to French arms.",
          e: [8, -6, -4], f: "d", v: "ae" }
      ],
      tide: "The Convention offered the kingship to William and Mary on February 13, 1689. The Bill of Rights became statute in December, and England entered the war against France that William had wanted from the start.",
      d: [-8, 4, 2] }
  ],
  outcomes: [
    { k: "james", t: (a, b, c) => a >= 62 && c <= 45, title: "James secures his rule",
      txt: "William's expedition fails or withdraws, and James keeps his army, his dispensing power and a Catholic heir. England moves toward the French model of monarchy: a large standing army, a managed Parliament, toleration by royal grace. English resources stay out of the coalition against Louis XIV, which changes the balance of power in Europe.",
      how: "Needs the king's authority to stay high while William's prospects fade. Open mainly to those close to the king or commanding his soldiers." },
    { k: "limited", t: (a) => a >= 48, title: "A king on conditions",
      txt: "James, or a regent ruling in his name, keeps the title under limits set by Parliament. Hereditary right survives in theory. The arrangement is unstable, since James never accepted limits willingly and a French army stands ready to restore him in full.",
      how: "Needs James to keep part of his authority through negotiation or a regency. The regency plan lost in the Lords by two or three votes." },
    { k: "hist", hist: true, t: () => true, title: "William and Mary, by Parliament's offer",
      txt: "This is close to the recorded outcome. The Bill of Rights (1689) barred the monarch from suspending laws or taxing without Parliament. Parliament met every year from then on, largely because William's wars needed annual funding. The change was peaceful in England and violent elsewhere: war in Ireland until 1691, with penal laws against the Catholic majority afterward, and fighting in the Scottish Highlands.",
      how: "The recorded course: James loses his supporters and flees, and the Convention fills the vacancy." }
  ],
  analysis: {
    drivers: [
      { h: "Fear of the French model", t: "Louis XIV's persecution of Protestants after 1685 gave English readers a concrete picture of Catholic absolute monarchy. James's standing army and his suspension of statutes seemed to follow the same path." },
      { h: "A Catholic heir", t: "While James's successors were Protestant, opponents could wait. The birth of June 10, 1688 removed that option within weeks." },
      { h: "Dutch strategy", t: "William needed England in his alliance against France, and the Dutch state paid for the fleet. Without that decision, English discontent had no army." },
      { h: "Wind and timing", t: "Louis XIV sent his army to the Rhine in September. The easterly wind of early November carried the Dutch past an English fleet that could not leave its anchorage." }
    ],
    why: "James lost because the groups a Stuart king relied on declined to defend him: Tory gentry, Anglican clergy and his own officers. He then fled before any negotiation could bind William. His flight let the Convention treat the throne as empty, and Tories and Whigs could both accept a wording that blurred whether he had been deposed.",
    alt: [
      "If the wind had stayed westerly, William's fleet might have been scattered as it was on its first attempt in October. James would have had a winter to consolidate.",
      "If James had stayed in London in December, William could hardly have taken the title. A regency or a conditional restoration becomes the likely result.",
      "If James had called a freely elected Parliament in the spring, most Tories would have stayed loyal and the invitation might never have been written."
    ],
    debate: "The older Whig account (Macaulay, Trevelyan) praised a moderate, consensual and bloodless change that preserved ancient liberties. Jonathan Israel stresses that it was a Dutch invasion serving Dutch strategy. Steve Pincus argues it was a violent and popular revolution in which two rival programs for modernizing the state competed, James's French-style one and his opponents' commercial one. Historians of Ireland and Scotland point out that 'bloodless' describes only one of the three kingdoms."
  }
},

/* ───────────── PARIS 1789 ───────────── */
{
  id: "paris1789", year: "1789", place: "Paris", native: "", ink: "#1f52a3",
  event: "The French Revolution",
  tags: ["Against absolute monarchy", "Western Europe", "18th century"],
  intro: "France in 1789 is the most populous kingdom in western Europe, with about 28 million people, and its treasury is close to bankruptcy. The American War added heavy debts, interest payments consume roughly half of royal revenue, and the nobles and high courts have refused new taxes unless the nation consents. Louis XVI therefore calls the Estates-General, an assembly that last met in 1614. It opens at Versailles in May 1789, after the worst harvest in decades has pushed bread prices in Paris toward their highest level of the century.",
  why: "Events in Paris gave later movements a vocabulary: citizen, rights, nation, left and right. They also showed how fast a tax dispute among elites can widen once hungry townspeople and peasants join it.",
  meters: [
    { n: "Royal authority", d: "The king's ability to command ministers, courts, officers and soldiers." },
    { n: "Popular mobilization", d: "How many Parisians and peasants are organized, armed and willing to act." },
    { n: "Common ground", d: "Trust between the king and the reforming deputies, the basis of any negotiated constitution." }
  ],
  start: [60, 45, 40],
  ids: [
    { k: "a", n: "Deputy of the Third Estate", w: 1.2,
      d: "A provincial lawyer elected by the commoners of your district. You arrived with a list of grievances asking for regular assemblies, fair taxes and careers open to merit.",
      pos: "Deputies hold the formal initiative in June. Your vote and your oath carry legal weight, and your authority fades whenever Parisians act on their own.",
      fate: "Most Third Estate deputies were lawyers and officeholders. They dismantled privilege in 1789 and then divided. Some became moderates who fled or were guillotined in 1793 and 1794; others sat in the Convention that tried the king." },
    { k: "b", n: "Market woman of Les Halles", w: 0.9,
      d: "You sell fish in the central market and feed a household on your earnings. When a four-pound loaf costs most of a laborer's daily wage, your family eats less.",
      pos: "You have no vote and no seat. Your leverage is collective and physical: market women could shame guardsmen, fill a road, and carry demands to the king in person.",
      fate: "Market women led the march of October 5, 1789. Women gained civil rights such as divorce in 1792 but no vote; Frenchwomen first voted in 1945. Women's political clubs were banned in October 1793." },
    { k: "c", n: "Liberal noble", w: 1.2,
      d: "An army officer from an old family who served in America and reads Montesquieu. You want a constitution with a strong elected chamber and a king who obeys the law.",
      pos: "Nobles who side with reform give the Assembly officers, credibility and a link to the king. The royal household and the Paris crowd both come to distrust you.",
      fate: "Forty-seven nobles joined the National Assembly on June 25, 1789. Many liberal nobles led the early revolution, then emigrated or were imprisoned after the monarchy fell in August 1792. Lafayette spent five years in Austrian and Prussian prisons." },
    { k: "d", n: "Parish priest", w: 1.0,
      d: "A curé from a poor rural parish, elected to the First Estate. You resent bishops drawn from great noble houses, and you see your parishioners' hunger every week.",
      pos: "Lower clergy hold the balance in June. When a majority of clerical deputies votes to join the commoners, the separation of the orders collapses.",
      fate: "On June 19 the clergy voted by 149 to 137 to join the Third Estate. In 1790 the Civil Constitution of the Clergy required an oath to the state. About half of parish priests refused, and that division fed civil war in the Vendée in 1793." },
    { k: "e", n: "Lady of the queen's household", w: 1.1,
      d: "You hold an office in the queen's household at Versailles, as your mother did. You believe the king's authority comes from God and from history, and that concessions extracted by pressure invite further pressure.",
      pos: "You have access to the royal family and, through relatives, to army commanders. Your difficulty is that the king hesitates and many soldiers sympathize with the crowd.",
      fate: "The king's brother Artois and leading courtiers left France days after July 14. Emigrant nobles formed armies abroad and their property was confiscated. Many returned only under Napoleon or in 1814." }
  ],
  chapters: [
    { date: "Versailles, June 1789", h: "Who speaks for the nation?",
      txt: "For six weeks the Estates-General has done nothing. The king doubled the number of Third Estate deputies and never settled the voting rule. If the three orders vote separately, clergy and nobility can outvote the commoners two to one. If deputies vote by head in one chamber, the commoners and their allies hold a majority.",
      opts: [
        { t: "Declare a National Assembly and swear not to disperse",
          bg: "On June 17 the Third Estate renamed itself the National Assembly and claimed the power to consent to taxes. Locked out of its hall on June 20, it met in an indoor tennis court and swore to stay together until France had a constitution. The idea came from pamphlets such as Sieyès's 'What Is the Third Estate?', which argued that commoners already were the nation.",
          m: "This moves sovereignty from the king to an elected body. Everyone else must now choose between recognizing the Assembly and dissolving it by force.",
          e: [-10, 8, -4], f: "abcd", v: "e" },
        { t: "Accept the king's reform program of June 23",
          bg: "At a royal session on June 23 Louis XVI offered real concessions: no taxes without the Estates' consent, a budget made public, and an end to arbitrary imprisonment. He also annulled the National Assembly's decrees and ordered the three orders to keep meeting apart. A year earlier the offer would have delighted reformers.",
          m: "Accepting keeps reform inside royal legality and preserves a basis for agreement. It leaves privilege and the voting rule intact, which is why the deputies refused to leave the hall.",
          e: [4, -4, 12], f: "e", v: "b" },
        { t: "Defend the separate orders",
          bg: "Most noble deputies and the bishops held that the kingdom had an ancient constitution of three orders, each with its own chamber and veto. The high court of Paris had ruled in September 1788 that the Estates should meet as in 1614. For them, voting by head meant the end of noble status as a legal fact.",
          m: "Holding this line protects the old hierarchy for now. It also convinces commoners that negotiation is useless, and it relies on a king willing to use troops.",
          e: [10, -2, -8], f: "e", v: "abd" }
      ],
      tide: "The king ordered the deputies to disperse and they stayed. Within days most clergy and 47 nobles had joined them, and on June 27 Louis told the remaining deputies to follow. He was already summoning regiments toward Paris.",
      d: [-6, 8, -2] },
    { date: "Paris, July 12 to 14, 1789", h: "Powder and bread",
      txt: "On July 11 the king dismisses Necker, the finance minister whom Parisians trust to keep grain and credit flowing. Some 20,000 soldiers, many of them Swiss and German regiments in French service, are camped around the capital. Bread reaches its highest price of the century on July 14. Crowds burn the customs gates and search for weapons.",
      opts: [
        { t: "Arm yourselves and take the Bastille's gunpowder",
          bg: "On the morning of July 14 a crowd took about 30,000 muskets from the Invalides veterans' hospital. The powder had been moved to the Bastille, a medieval fortress and state prison holding seven prisoners. After hours of fighting, joined by mutinous French Guards with cannon, the governor surrendered. Around a hundred attackers died.",
          m: "An armed capital makes a royal military solution impossible. It also establishes that crowd violence can decide political questions, a precedent that returns in 1792.",
          e: [-12, 12, -4], f: "b", v: "e" },
        { t: "Organize a citizens' militia to keep order",
          bg: "The electors of Paris, propertied men who had chosen the city's deputies, formed a committee at the city hall on July 13 and decided to raise a militia of 48,000. Its purpose was double: to resist the regiments and to stop looting. It became the National Guard, commanded by Lafayette.",
          m: "A militia of taxpayers gives the revolution its own police and gives moderates a force they control. Whoever commands it can bargain with both king and crowd.",
          e: [-4, -2, 10], f: "ac", v: "" },
        { t: "Urge the king to use the regiments",
          bg: "Marshal de Broglie, the new war minister, had the troops to occupy Paris. His officers warned that soldiers could not be relied on to fire; the French Guards had already gone over to the crowd. On July 15 Louis told the Assembly the regiments would withdraw, and the next day he recalled Necker.",
          m: "A successful occupation would restore royal authority at the price of bloodshed and a bankrupt treasury. A failed one would destroy the monarchy's remaining credit.",
          e: [12, -4, -8], f: "e", v: "abcd" }
      ],
      tide: "The fortress surrendered on July 14. The king visited Paris three days later and accepted the new red, white and blue cockade. In the countryside, rumors of aristocratic brigands set off the Great Fear, and peasants burned manorial records across much of France.",
      d: [-10, 10, -4] },
    { date: "Versailles and Paris, August to October 1789", h: "The king's veto",
      txt: "On the night of August 4 the Assembly abolishes tithes, tax privileges and the feudal regime, though most dues on land are to be bought out, not cancelled. On August 26 it adopts the Declaration of the Rights of Man and of the Citizen. The king delays his signature. Deputies argue over whether he may veto laws and whether France needs an upper chamber, while bread is scarce again in Paris and a newly arrived regiment is feted at Versailles.",
      opts: [
        { t: "March to Versailles and bring the king to Paris",
          bg: "On October 5 about 7,000 women set out from the markets and the city hall, dragging cannon through the rain, to demand bread and the king's assent to the August decrees. The National Guard followed. After a dawn attack on the queen's apartments, the royal family agreed to move to the Tuileries palace in Paris.",
          m: "With king and Assembly both in Paris, national politics now takes place within reach of the city's crowds. Louis signs the decrees, and from then on regards himself as a prisoner.",
          e: [-10, 10, -4], f: "b", v: "e" },
        { t: "Back two chambers and a full royal veto",
          bg: "A group of deputies called the Monarchiens, led by Mounier, proposed a constitution on the English pattern: an elected lower house, a senate, and a king able to block any law. In September the Assembly rejected the second chamber by 849 votes to 89 and gave the king only a delaying veto.",
          m: "A strong veto and a senate might have reconciled moderate nobles and the king to the new order. The plan needed a monarch who accepted August 4 sincerely, and Louis had given little sign of that.",
          e: [4, -6, 12], f: "c", v: "b" },
        { t: "Persuade the king to leave for a loyal garrison",
          bg: "On October 5 ministers urged Louis to withdraw to Rouen or to the fortress city of Metz, where loyal troops were stationed. He refused to become a fugitive king. When he did attempt flight, in June 1791, he was recognized and stopped at Varennes, and trust in him collapsed.",
          m: "From a provincial stronghold the king could bargain or fight. France would then have two rival centers of authority, the usual precondition of civil war.",
          e: [10, -4, -10], f: "e", v: "abd" }
      ],
      tide: "The women's march went ahead on October 5. By the evening of October 6 the royal family was lodged in Paris, and the Assembly followed within two weeks.",
      d: [-6, 6, -4] }
  ],
  outcomes: [
    { k: "order", t: (a, b) => a >= 60 && b <= 60, title: "The king's order restored",
      txt: "Regiments hold Paris and the Assembly is dissolved or tamed. Louis rules through his June 23 program: tax consent and some civil liberties, with privilege intact. The treasury is still empty, the harvest still poor and the soldiers still unreliable, so this order is likely to be tested again within months.",
      how: "Needs royal authority to hold while the crowds stay unarmed. Open mainly to those with access to the king and his commanders." },
    { k: "const", t: (a, b, c) => c >= 55 && a >= 35, title: "A negotiated constitutional monarchy",
      txt: "King and Assembly settle on a constitution with two chambers and a real royal veto. France resembles Britain after 1688, with a propertied electorate. The settlement depends on Louis keeping his word and on bread reaching Paris, and peasants who have stopped paying dues will not resume.",
      how: "Needs trust between king and deputies to grow at each step. Deputies and liberal nobles had the most influence over it." },
    { k: "hist", hist: true, t: () => true, title: "The king in Paris",
      txt: "By October 1789 privilege is abolished in law, the Assembly governs from Paris, and the king signs what he is given. This is close to the recorded course. From here the same pressures continued: church reform split the country in 1790, the king fled in 1791, war began in 1792, and the monarchy fell that August.",
      how: "The recorded course: an armed capital, a hesitant king and an Assembly carried along by both." }
  ],
  analysis: {
    drivers: [
      { h: "A bankrupt treasury", t: "War debts could be serviced only with new taxes, and the privileged orders refused them without a national assembly. The monarchy's crisis began among its own elites in 1787." },
      { h: "Hunger", t: "The harvest of 1788 failed after hail and drought. By July 1789 bread took most of a Paris laborer's wage, which put crowds in the street at the moment politics stalled." },
      { h: "Public opinion", t: "Thousands of pamphlets and the drafting of grievance lists in every parish taught people to think of themselves as a nation with claims on the state." },
      { h: "An unreliable army", t: "Soldiers lived among the townspeople they were asked to police. Once the French Guards joined the crowd, the king's last instrument was gone." }
    ],
    why: "Louis XVI wavered between concession and force and achieved neither. Each delay made the next compromise look like weakness. By autumn the Assembly depended on Parisian crowds for its safety and the king was their captive, so no stable middle position remained for either.",
    alt: [
      "If the king had granted voting by head in December 1788, when he doubled the Third Estate, the deadlock of May and June would not have occurred and reform could have proceeded under royal leadership.",
      "If the harvest of 1788 had been normal, deputies would have argued at Versailles without tens of thousands of hungry Parisians behind them.",
      "If the army had obeyed in July, the Assembly would have been dispersed. The fiscal crisis would have remained, and with it the need to summon some representative body again.",
      "If Louis had sincerely accepted a constitutional role in 1789, the Monarchiens' English-style settlement had a chance. His flight in 1791 suggests he never did."
    ],
    debate: "Georges Lefebvre and Albert Soboul read 1789 as a bourgeois revolution against a feudal aristocracy. Alfred Cobban and François Furet replied that nobles and wealthy commoners were socially alike and that the conflict was political and ideological. Timothy Tackett shows deputies becoming revolutionaries through the experience of that summer. Theda Skocpol places the collapse in a state overstretched by competition with Britain. Historians of the Caribbean add that the wealth of colonial slavery, and the revolt against it in Saint-Domingue, belong to the same story."
  }
},

/* ───────────── CAP-FRANÇAIS 1791 ───────────── */
{
  id: "lecap1791", year: "1791", place: "Cap-Français, Saint-Domingue", native: "Okap · Ayiti", ink: "#0e6e52",
  event: "The Haitian Revolution",
  tags: ["Against slavery and colonial rule", "Caribbean", "18th century"],
  intro: "In 1789 the French colony of Saint-Domingue occupies the western third of an island its first inhabitants called Ayiti. It produces about two fifths of the sugar and over half of the coffee sold in Europe. Close to half a million enslaved people work its plantations. About two thirds of them were born in Africa, because so many die within a few years that planters buy some 30,000 new captives annually. Around 30,000 whites and a similar number of free people of color live among them. The free people of color, many of them landowners and slaveholders, are barred from office and from many professions by race laws. News of the Declaration of the Rights of Man reaches every group, and each reads it differently.",
  why: "This is the only revolt of enslaved people that ended in an independent state. It forced the French Republic to abolish slavery, defeated French, Spanish and British armies, and tested whether the rights proclaimed in Paris applied to everyone.",
  meters: [
    { n: "Planter and colonial power", d: "The ability of slaveholders and French officials to hold plantations by force." },
    { n: "Insurgent strength", d: "The numbers, arms and organization of people who have freed themselves." },
    { n: "Rivalry among empires", d: "How far war among France, Spain and Britain gives the insurgents allies, weapons and room to maneuver." }
  ],
  start: [70, 30, 30],
  ids: [
    { k: "a", n: "Enslaved field worker", w: 0.9,
      d: "You were born in the kingdom of Kongo, captured in war and sold at the coast. You cut cane on a plantation of the northern plain, in a work gang of two hundred. Before you were enslaved you carried a musket in a king's army.",
      pos: "People like you are nine in ten of the colony's population and the entire labor force behind its wealth. Alone you have no rights at all; assembled, you are an army.",
      fate: "Field workers made the revolution and won legal freedom in 1793. Under Toussaint and his successors they were ordered back to the plantations as wage laborers. Many left for small family farms in the hills, which became the basis of Haitian rural life." },
    { k: "b", n: "Plantation driver", w: 1.1,
      d: "You were born in the colony and you direct a work gang under the overseer's orders, a post called commandeur. You speak Creole and French, travel between estates on errands, and know which drivers on neighboring plantations can be trusted.",
      pos: "Drivers and coachmen organized the rising of August 1791, since they could move about and command obedience. Most of the insurgent officers came from this group.",
      fate: "Toussaint Louverture had been a coachman and was free by 1776. Men from this layer became generals, then the ruling officers of independent Haiti. Toussaint himself was deported in 1802 and died in a French fortress prison in April 1803." },
    { k: "c", n: "Free woman of color", w: 0.9,
      d: "Your mother was freed by your French father. You own a coffee farm in the hills and a dozen enslaved workers. You are wealthier than most whites in the colony, and by law you may not wear certain fabrics or sit beside them in church.",
      pos: "Free people of color staff the colonial militia and own perhaps a quarter of the colony's enslaved people. Whichever side they join gains experienced soldiers.",
      fate: "Free men of color won legal equality in April 1792. Their leaders fought at different times against white planters, against Toussaint, and finally beside Dessalines for independence. Their descendants formed much of the new state's landed and commercial elite." },
    { k: "d", n: "White planter", w: 1.1,
      d: "You own a sugar estate worth more than most French noble fortunes. You want freedom to trade with any nation and an assembly controlled by planters. You regard any discussion of rights for nonwhites as a threat to your life.",
      pos: "Planters hold the property and the colonial assemblies. They are few, they quarrel with poorer whites and with French officials, and their security depends entirely on soldiers.",
      fate: "Thousands of planters fled to Cuba, Jamaica, Louisiana and the port cities of the United States. In 1825 France obliged Haiti to pay an indemnity of 150 million francs to compensate former colonists, later reduced to 90 million. Haiti borrowed from French banks to pay it and carried the debt into the 20th century." },
    { k: "e", n: "French official", w: 1.1,
      d: "You came out from France in 1791 to serve the colony's administration. You believe in the Revolution, and in 1792 you join the civil commissioners sent to enforce equality for free men of color and to keep the colony French. Their 6,000 soldiers are all the force you have on an island at war.",
      pos: "Officials hold legal authority and little force. The commissioner Sonthonax needed fighters in 1793, and the only people able to supply them were the insurgents.",
      fate: "Sonthonax proclaimed abolition in the north on August 29, 1793, and the Convention in Paris extended it to all French colonies on February 4, 1794. Bonaparte reversed that policy in 1802, and most of the soldiers he sent died of yellow fever or in battle." }
  ],
  chapters: [
    { date: "Cap-Français, August 1791", h: "The northern plain in flames",
      txt: "For two years the free population has fought over what the French Revolution means here. Whites demand self-government. Free men of color demand equality, and their leader Vincent Ogé is broken on the wheel in the town square in February 1791. On a night in mid August, delegates from about a hundred plantations meet in the woods at Bois Caïman, where tradition records a religious ceremony led by Boukman Dutty and the priestess Cécile Fatiman. A week later the cane fields burn.",
      opts: [
        { t: "Join the rising",
          bg: "On the night of August 22 enslaved people on the northern plain rose in a coordinated attack. Within a month they had destroyed over a thousand sugar and coffee estates and numbered in the tens of thousands. Many were veterans of African wars and fought in small mobile units. Their first demands were limited: three free days a week and an end to the whip.",
          m: "The rising destroys the plantations' economic base and creates an armed force that no party in the colony can ignore from then on. Every later decision, including those of the French legislature, responds to it.",
          e: [-10, 12, 2], f: "ab", v: "d" },
        { t: "Press for equal rights for free people of color",
          bg: "Free men of color argued that as property owners and taxpayers they were entitled to the rights of citizens. After fighting between whites and free men of color in the west and south, the French legislature granted them full equality on April 4, 1792. Its motive was partly practical: uniting all free men against the enslaved.",
          m: "Equality for the free strengthens the slaveholding order by ending its internal quarrel. It also breaches the color line, the principle on which that order rests.",
          e: [6, -4, 0], f: "ce", v: "" },
        { t: "Defend the plantations and appeal to Jamaica",
          bg: "The colonial assembly at Cap-Français refused concessions and asked the British governor of Jamaica for troops and muskets before it informed the French government. Planters executed captured insurgents by the hundreds. Many already preferred British protection, with slavery guaranteed, to rule by a revolutionary France.",
          m: "Force without concession commits planters to total victory, which they lack the soldiers to win. Turning to Britain invites a rival empire into the conflict.",
          e: [10, -6, 4], f: "d", v: "ab" }
      ],
      tide: "The rising spread across the north through the autumn. Boukman was killed in November. Jean-François and Biassou took command, with a former coachman named Toussaint among Biassou's officers. Planters held the towns and little else.",
      d: [-10, 14, 6] },
    { date: "Saint-Domingue, 1793", h: "Three flags",
      txt: "France is now a republic at war with Spain and Britain, both of which hold neighboring colonies. Spain arms the insurgent generals from across the border in Santo Domingo. In June 1793 a quarrel between the republican commissioners and a new governor turns into a battle in Cap-Français, and the town burns. The commissioner Sonthonax offers freedom to any insurgent who will fight for the Republic. British troops prepare to land from Jamaica at the planters' invitation.",
      opts: [
        { t: "Rally to the French Republic in exchange for general emancipation",
          bg: "Short of soldiers, Sonthonax abolished slavery in the northern province on August 29, 1793. The National Convention confirmed abolition for every French colony on February 4, 1794, after seating three deputies from Saint-Domingue: one Black, one of mixed ancestry and one white. Toussaint left the Spanish army for the French that spring, bringing about 4,000 disciplined troops.",
          m: "This joins the insurgents' freedom to the survival of the Republic in the Caribbean. Abolition becomes French law because the people concerned had already made it a fact.",
          e: [-8, 10, 4], f: "abce", v: "d" },
        { t: "Fight under the Spanish king",
          bg: "Spain gave the insurgent leaders commissions, uniforms and supplies, and promised freedom and land to their soldiers. It made no offer to end slavery, which continued in its own colonies. Jean-François and Biassou remained in Spanish service and left the island after Spain made peace in 1795.",
          m: "Spanish support keeps the insurgent armies supplied. It secures freedom for soldiers only, and leaves the plantation system open to restoration.",
          e: [2, 2, 6], f: "a", v: "" },
        { t: "Invite the British and guarantee slavery",
          bg: "Planters signed an agreement with Britain, and British forces occupied the western ports from September 1793. The British government hoped to add the richest colony in the world to its empire. Over five years it sent roughly 20,000 soldiers, lost well over half of them, mostly to yellow fever, and withdrew in 1798 after negotiating with Toussaint.",
          m: "A British conquest would preserve slavery and the racial order. It also gives every nonwhite fighter in the colony a reason to back the Republic.",
          e: [12, -6, 6], f: "d", v: "abce" }
      ],
      tide: "Abolition was proclaimed in 1793 and confirmed by the Convention in 1794. Toussaint's army drove out the Spanish, contained the British, and by 1800 controlled the whole colony.",
      d: [-12, 12, 10] },
    { date: "Saint-Domingue, 1801 to 1803", h: "Bonaparte's expedition",
      txt: "Toussaint issues a constitution in 1801. It abolishes slavery forever, names him governor for life and keeps the colony French. It also binds former slaves to their plantations as paid laborers under military discipline, since export crops fund the army. Bonaparte, now ruler of France and at peace with Britain, sends his brother-in-law Leclerc with more than 20,000 troops and secret instructions to remove the Black generals. In the summer of 1802 word arrives that slavery has been restored in Guadeloupe.",
      opts: [
        { t: "Fight for full independence",
          bg: "After Toussaint's arrest in June 1802, resistance continued among field workers in the hills. News from Guadeloupe convinced the Black and mixed-race generals serving Leclerc that France meant to enslave them again. They defected in October under Dessalines and Pétion. Yellow fever killed Leclerc and most of his army, and the French surrendered after the battle of Vertières in November 1803.",
          m: "Independence makes freedom safe from any future reversal by a French government. The new state will stand alone among slaveholding empires, with its fields burned and its trade partners hostile.",
          e: [-12, 12, 0], f: "abc", v: "de" },
        { t: "Hold to Toussaint's settlement: self-rule under the French flag",
          bg: "Toussaint wanted the benefits of French trade and protection with government in the hands of those who had won freedom. His labor code kept plantations running and was resented by field workers, who had hoped for land of their own. The plan required Bonaparte's consent. In exile on St Helena he reportedly called the expedition a great mistake.",
          m: "Autonomy might have spared the colony the war of 1802 to 1803 and decades of isolation. It leaves emancipation dependent on French goodwill and keeps the plantation regime.",
          e: [12, 2, -4], f: "e", v: "" },
        { t: "Collaborate with the French expedition",
          bg: "Leclerc arrived promising to respect freedom, and at first several of Toussaint's generals submitted. Rigaud and Pétion, leaders of the free people of color, returned from exile with the fleet. Planters came back to reclaim estates. Leclerc's letters to Bonaparte soon proposed a war of extermination against the Black adults who had borne arms.",
          m: "A French victory restores the colonial order and, as Guadeloupe showed, slavery with it. Collaboration by officers of color was what made the expedition's early success possible.",
          e: [12, -8, -2], f: "d", v: "ab" }
      ],
      tide: "Toussaint was seized and deported in June 1802. The generals turned against France that autumn. On January 1, 1804, Dessalines declared the independence of Haiti, restoring the island's indigenous name.",
      d: [-8, 10, -4] }
  ],
  outcomes: [
    { k: "restored", t: (a, b) => a >= 70 && b <= 50, title: "Slavery restored",
      txt: "French forces, or British ones, regain control of the plains and reimpose slavery, as France did in Guadeloupe in 1802, where it lasted until 1848. Survivors of the insurgent armies hold out in the mountains as maroon communities. The sugar economy resumes, and the example that frightened slaveholders from Virginia to Brazil is erased.",
      how: "Needs colonial power to recover and the insurgent armies to be broken. Open to planters and to officials who command an expedition; Bonaparte tried it with tens of thousands of soldiers and failed." },
    { k: "autonomy", t: (a, b) => a >= 54 && b >= 60, title: "A self-governing colony",
      txt: "Saint-Domingue stays French in name, governed by its own generals under a constitution that forbids slavery. Trade with France continues and no indemnity is ever demanded. Freedom rests on an agreement with the French government, and field workers remain tied to plantations by labor codes they did not choose.",
      how: "Needs a French government willing to accept Toussaint's constitution. The decision lay with French officials far more than with anyone on the island." },
    { k: "divided", t: (a) => a >= 54, title: "A divided island",
      txt: "Neither side wins. French or British garrisons hold the port towns and part of the plains, with slavery in force there, while armies of the formerly enslaved hold the mountains and the north. The island looked much like this between 1793 and 1798. Such a division is costly for an empire to maintain, and fever kills its soldiers faster than they can be replaced.",
      how: "Needs colonial power to recover in part while the insurgent armies survive in weakened form. Several years of the war looked like this." },
    { k: "hist", hist: true, t: () => true, title: "Haiti, 1804",
      txt: "This is close to the recorded outcome. Haiti became the second independent state in the Americas and the first to abolish slavery permanently. Dessalines ordered the killing of most remaining French colonists in early 1804. France recognized Haiti only in 1825, in exchange for an indemnity of 150 million francs, and the United States withheld recognition until 1862. Defeat in Saint-Domingue led Bonaparte to sell Louisiana to the United States in 1803.",
      how: "The recorded course: the insurgents become the strongest army on the island, and France's attempt at reconquest unites them." }
  ],
  analysis: {
    drivers: [
      { h: "Numbers and brutality", t: "Enslaved people outnumbered the free by roughly eight to one, and the death rate meant most had been born free in Africa. The system depended on constant terror and constant imports." },
      { h: "A divided master class", t: "Planters, poorer whites, free people of color and French officials fought one another from 1789 to 1792. Their conflict armed people of every status and showed that authority could be defied." },
      { h: "African military experience", t: "John Thornton has shown that many captives were former soldiers from the civil wars of Kongo. They brought tactics, discipline and political ideas about kingship and justice." },
      { h: "War among empires, and disease", t: "From 1793 the insurgents could bargain with France, Spain and Britain in turn. Yellow fever, to which newly arrived European soldiers had no resistance, destroyed two invading armies." }
    ],
    why: "Abolition came because the insurgents made themselves the only force able to hold the colony for France. Independence came because Bonaparte chose reconquest over partnership, and the restoration of slavery in Guadeloupe revealed his intentions. That news united Black and mixed-race officers who had recently fought each other.",
    alt: [
      "If Bonaparte had confirmed Toussaint as governor, the colony might have remained an autonomous French territory with slavery abolished.",
      "If the British occupation of 1793 to 1798 had succeeded, slavery would have continued under a new flag, perhaps until British emancipation in the 1830s.",
      "If free people of color and white planters had united in 1790, the rising of 1791 would have met a far stronger militia.",
      "If independent Haiti had been recognized and allowed to trade freely, without the 1825 indemnity, its later economic history could have been very different."
    ],
    debate: "C. L. R. James's 'The Black Jacobins' (1938) placed Toussaint and the masses at the center of the Atlantic revolutions. Carolyn Fick studies the revolution from below and stresses field workers' own aim of land and autonomy, often against their generals. Laurent Dubois traces how the insurgents widened the meaning of French citizenship. Michel-Rolph Trouillot argues that the revolution was unthinkable to contemporaries and was then left out of Western histories of the age."
  }
},

/* ───────────── LONDON 1848 ───────────── */
{
  id: "london1848", year: "1848", place: "London", native: "", ink: "#414a57",
  event: "Industrial Britain and the People's Charter",
  tags: ["Industrialization and the vote", "Western Europe", "19th century"],
  intro: "The Industrial Revolution has no single date. Between about 1760 and 1850, steam power, factories and railways changed how people in Britain worked and where they lived. London in the 1840s holds over two million people. The Reform Act of 1832 gave the vote to middle-class men and left roughly four in five adult men, and all women, without it. The New Poor Law of 1834 sends the destitute to workhouses. In 1838 working people's associations publish the People's Charter with six demands: a vote for every man, a secret ballot, no property qualification for members of Parliament, pay for members, equal electoral districts, and annual Parliaments.",
  why: "Britain industrialized first and had no revolution in 1848, the year governments fell from Paris to Vienna. Asking why tells us as much about revolutions as studying the ones that happened.",
  meters: [
    { n: "Government confidence", d: "The cabinet's ability to police, concede or repress without losing control." },
    { n: "Chartist mobilization", d: "The number of working people organized behind the Charter, and how far they are prepared to go." },
    { n: "Cross-class alliance", d: "Cooperation between middle-class reformers and working-class radicals, the combination that forced the 1832 Act." }
  ],
  start: [65, 50, 35],
  ids: [
    { k: "a", n: "Spitalfields silk weaver", w: 1.0,
      d: "You weave silk on a handloom in an east London garret, as your mother and grandmother did. Cheaper imports and power looms have cut your piece rates by more than half in twenty years.",
      pos: "Skilled artisans in declining trades are the core of London Chartism: literate, organized in trade societies, and with little left to lose.",
      fate: "Handloom weaving in Spitalfields had nearly disappeared by the 1860s. Many former Chartists moved into trade unions, cooperatives and Liberal politics. Skilled men in towns received the vote in 1867." },
    { k: "b", n: "Chartist seamstress", w: 0.8,
      d: "You sew shirts at home for a contractor, paid by the piece, and belong to a Female Chartist Association. More than a hundred such associations exist. Early drafts of the Charter included votes for women; the final text dropped them as too controversial.",
      pos: "Women collect signatures, run boycotts of hostile shopkeepers and fill the meetings. The movement's leaders ask for a male franchise all the same.",
      fate: "Women's part in Chartism declined in the 1840s as the movement stressed the male breadwinner's wage. Some women ratepayers gained the municipal vote in 1869, and women voted for Parliament on equal terms with men only in 1928." },
    { k: "c", n: "Manufacturer and free trader", w: 1.2,
      d: "You own a factory and belong to the Anti-Corn Law League, which wants tariffs on imported grain abolished. You received the vote in 1832. You think landowners run the state for their own benefit, and you worry about what your workers would do with a ballot.",
      pos: "Your class is the prize both sides compete for. With the middle classes beside them, working people forced reform in 1832; without them, Chartism faces the state alone.",
      fate: "The Corn Laws were repealed in 1846, the League's complete victory. Manufacturers mostly joined the Liberal party, and many enrolled as special constables against the Chartists in 1848." },
    { k: "d", n: "Whig member of Parliament", w: 1.3,
      d: "A landowner's son sitting for a small borough. You supported the 1832 Act as a final settlement and regard universal suffrage as a threat to property.",
      pos: "Parliament can reject petitions indefinitely, and it also decides which grievances to relieve. Your choices set the mixture of coercion and concession.",
      fate: "The governing class survived 1848 intact. The same parliamentary families later passed the reform acts of 1867 and 1884, extending the vote on their own timetable." },
    { k: "e", n: "Irish dock laborer", w: 0.9,
      d: "You left County Cork during the famine that began in 1845 and unload ships on the Thames for day wages. You want the union with Britain repealed, and you see the Chartists as allies against the same government.",
      pos: "Irish migrants were a large share of London's poorest workers. In 1848 Irish Confederates and Chartists marched together, which alarmed ministers more than either group alone.",
      fate: "The famine killed about a million people in Ireland and drove another million abroad. The Young Ireland rising of July 1848 was put down quickly. Its leaders and several London Chartists were transported to Australia." }
  ],
  chapters: [
    { date: "Britain, 1838 to 1842", h: "Moral force or physical force",
      txt: "The first Chartist petition, with nearly 1.3 million signatures, is rejected by the Commons in 1839. That November several thousand armed miners and ironworkers march on Newport in Wales, and soldiers kill about twenty. A second petition in 1842 carries over 3.3 million signatures and is refused by 287 votes to 49. That summer, strikes against wage cuts spread across the industrial north. The movement argues over method.",
      opts: [
        { t: "Moral force: petition, educate, persuade",
          bg: "William Lovett and the London Working Men's Association, who drafted the Charter, believed working people would win the vote by proving themselves informed and orderly. They built reading rooms, schools and temperance societies. Critics answered that Parliament had already ignored millions of signatures.",
          m: "This approach keeps the movement legal and attractive to middle-class allies. Its weakness is that it gives a hostile Parliament no reason to act.",
          e: [2, 4, 6], f: "ab", v: "" },
        { t: "Physical force: drill, arm, and prepare a general strike",
          bg: "Feargus O'Connor's newspaper, the Northern Star, sold up to 50,000 copies a week and spoke the language of menace. Some Chartists bought pikes and practiced drill at night. The convention of 1839 debated a month-long general strike, called the sacred month, then abandoned it for lack of funds.",
          m: "The threat of force had worked for reformers in 1832, when the middle classes shared it. Used by workers alone, it frightens property owners toward the government and justifies arrests.",
          e: [-2, 10, -8], f: "ae", v: "cd" },
        { t: "Set the vote aside: cheaper bread and shorter hours first",
          bg: "The Anti-Corn Law League offered workers a concrete gain, cheaper food, through repeal of the grain tariff. Factory reformers campaigned for a ten-hour working day for women and young people, which passed in 1847. Many Chartists distrusted the League as an employers' scheme to lower wages.",
          m: "Material concessions relieve distress and show that the unreformed Parliament can respond. Each one also reduces the pressure behind the Charter.",
          e: [4, -6, 10], f: "cd", v: "" }
      ],
      tide: "Parliament refused both petitions. The strikes of 1842 collapsed under arrests, with hundreds of Chartists jailed or transported. Trade then revived, and the movement shrank for five years.",
      d: [2, 4, -4] },
    { date: "London, spring 1848", h: "The tenth of April",
      txt: "A financial crisis in 1847 throws thousands out of work. In February 1848 a revolution in Paris overthrows the French king within three days, and uprisings follow across Europe. The Chartists gather a third petition and call a mass meeting on Kennington Common, south of the Thames, for April 10, to be followed by a procession to Parliament. The government bans the procession under a law of 1661, puts the Duke of Wellington in charge of defense, and sends the queen to the Isle of Wight.",
      opts: [
        { t: "March on Parliament in defiance of the ban",
          bg: "Some delegates argued that only a confrontation would move the government. Against them stood about 8,000 soldiers kept out of sight, 4,000 police, cannon at the bridges, and a very large body of special constables. The bridges over the Thames could be closed, trapping the meeting on the south bank.",
          m: "A forced crossing would probably end in bloodshed. It might discredit the government, as the killing of protesters at Peterloo did in 1819, or it might destroy the movement's organization in a day.",
          e: [-4, 12, -8], f: "e", v: "cd" },
        { t: "Hold the meeting, cancel the procession",
          bg: "This is what O'Connor did. He told the crowd, estimated anywhere from 20,000 to 150,000, to disperse peacefully, and the petition went to Parliament in cabs. He claimed 5.7 million signatures. A Commons committee counted 1,975,496 and reported invented names, the queen's among them, and members laughed.",
          m: "Compliance avoids a massacre and keeps leaders out of prison. It also lets the government present the day as a humiliation of Chartism.",
          e: [4, -4, 4], f: "ab", v: "" },
        { t: "Enroll as a special constable",
          bg: "The government swore in volunteers to guard buildings and streets with truncheons; contemporary figures range from 85,000 to 170,000. Shopkeepers, clerks and gentlemen enrolled in large numbers, as did some workmen under pressure from employers. The display mattered politically: it showed that the property-owning classes stood with the state.",
          m: "Mass enrollment tells ministers they need not concede anything. It marks how far the alliance of 1832 between middle and working classes has dissolved.",
          e: [8, -8, -4], f: "cd", v: "abe" }
      ],
      tide: "The meeting on April 10 was peaceful, and rain ended it early. Newspapers declared Chartism finished, although large rallies continued in London and the north through the summer.",
      d: [6, -6, -2] },
    { date: "London, summer 1848 and after", h: "After Kennington",
      txt: "The Paris workers' rising in June is crushed with thousands dead. In London, police break up Chartist meetings and informers attend the rest. A small group plans an insurrection for August. Others ask what the movement should become now that Parliament has refused the Charter three times.",
      opts: [
        { t: "Join the underground plan for a rising",
          bg: "Delegates met in London taverns to plan simultaneous risings for August 16. Police spies sat on the committee. Police arrested the leaders, among them William Cuffay, a London tailor whose father had been enslaved on St Kitts. He was transported to Tasmania for life.",
          m: "A conspiracy without mass support and full of informers gives the state an easy victory and a reason for further arrests.",
          e: [-2, 10, -6], f: "ae", v: "cd" },
        { t: "Build for the long term: unions, cooperatives, land",
          bg: "O'Connor's Land Company collected small subscriptions from some 70,000 members to settle workers on smallholdings. It was wound up in 1851. More durable were cooperative shops on the Rochdale model of 1844 and the craft unions of the 1850s, which bargained over wages and stayed out of politics for a time.",
          m: "These institutions improve members' lives within the existing order and train a generation of working-class organizers. The vote waits.",
          e: [2, -4, 2], f: "ab", v: "" },
        { t: "Ally with middle-class radicals for household suffrage",
          bg: "In 1848 the radical member of Parliament Joseph Hume proposed a 'Little Charter': votes for male householders, a secret ballot and three-year Parliaments. Many Chartists called it a betrayal of universal suffrage. A similar alliance of Liberals and organized workers eventually produced the Reform Act of 1867.",
          m: "A reduced demand backed by two classes has a far better chance in Parliament than a full demand backed by one. It leaves out lodgers, laborers and all women.",
          e: [-4, 2, 14], f: "cd", v: "" }
      ],
      tide: "The August conspirators were arrested and transported. Trade recovered from 1849, emigration to North America and Australia rose, and Chartism faded as a mass movement during the 1850s.",
      d: [4, -8, 2] }
  ],
  outcomes: [
    { k: "rising", t: (a, b) => b >= 70, title: "Rising and repression",
      txt: "Chartists attempt armed risings in London and the northern towns. Troops moved by railway defeat them within days. Executions and transportations follow, and property owners' fear of insurrection postpones any widening of the vote for decades. Peterloo in 1819 and Newport in 1839 suggest this is how a confrontation would have ended.",
      how: "Needs the movement to choose force at each step. Open to those with standing among London's artisans and laborers." },
    { k: "reform", t: (a, b, c) => c >= 58, title: "Reform twenty years early",
      txt: "Middle-class radicals and moderate Chartists together carry a bill for household suffrage around 1850. Skilled workingmen vote a generation sooner than they did. Laborers, lodgers and women remain excluded, and the six points remain a program for the future.",
      how: "Needs the alliance between middle-class and working-class reformers to be rebuilt. Manufacturers and members of Parliament had the most influence over it." },
    { k: "hist", hist: true, t: () => true, title: "The Charter refused, then enacted piece by piece",
      txt: "This is close to the recorded outcome. Chartism failed in 1848 without a battle. Five of its six points later became law: the property qualification for members ended in 1858, the secret ballot came in 1872, the male franchise widened in 1867 and 1884 and became universal in 1918, and members were paid from 1911. Annual Parliaments never arrived.",
      how: "The recorded course: a confident state, a divided movement and a recovering economy." }
  ],
  analysis: {
    drivers: [
      { h: "Exclusion after 1832", t: "Working people had campaigned beside the middle classes for reform and received nothing. The Poor Law of 1834, passed by the reformed Parliament, convinced many that only the vote would protect them." },
      { h: "The trade cycle", t: "Chartism surged in the depressions of 1837 to 1842 and 1847 to 1848 and ebbed when employment returned. Hunger supplied the numbers." },
      { h: "Print and organization", t: "Cheap newspapers, lecture tours and the first national working-class party connected London artisans with northern factory hands." },
      { h: "Empire and slavery", t: "British industry drew on cotton grown by enslaved people in the United States and on protected markets in India. Colonies also received transported radicals and millions of emigrants, which lowered pressure at home." }
    ],
    why: "The British state in 1848 combined force with selective concession. Ministers had repealed the Corn Laws in 1846 and limited factory hours in 1847, which removed two grievances. The middle classes, already enfranchised, sided with the government. Railways and the telegraph let a modest army reach any town quickly, and soldiers stayed loyal. When trade recovered, the crowds thinned.",
    alt: [
      "If the Reform Act had failed in May 1832, middle-class and working-class radicals would have stayed united against the aristocracy. Britain might then have faced its crisis with the alliance that toppled governments in Paris.",
      "If Peel had refused to repeal the Corn Laws while famine spread in Ireland, the Anti-Corn Law League's money and voters might have joined the agitation of 1848.",
      "If troops had fired on the Kennington crowd, the result is hard to predict. Peterloo in 1819 produced outrage and no revolution. A massacre in the capital during a year of European revolutions could have gone differently."
    ],
    debate: "Élie Halévy proposed that Methodism taught English workers discipline and turned them away from revolution; E. P. Thompson replied that religion and radicalism often shared the same people. Gareth Stedman Jones argues that Chartism was a political movement which declined once the state stopped behaving as the Chartists said it would. Dorothy Thompson recovered the part played by women and the Irish. Eric Williams and later economic historians debate how much slavery and empire financed the industrial economy behind all of this."
  }
},

/* ───────────── DELHI 1857 ───────────── */
{
  id: "delhi1857", year: "1857", place: "Delhi", native: "دہلی · दिल्ली", ink: "#8c2d5a",
  event: "The Great Rebellion of 1857",
  tags: ["Against colonial rule", "South Asia", "19th century"],
  intro: "By 1857 the British East India Company, a trading corporation with its own army, rules most of the Indian subcontinent. Its three armies count over 230,000 Indian soldiers, called sepoys, and about 45,000 British troops. Many sepoys of the Bengal Army come from landholding peasant families of Awadh, a kingdom the Company annexed in 1856. Under a rule called the Doctrine of Lapse the Company has also taken over states whose rulers died without a natural heir. Land taxes are high, missionaries preach in public, and Indian textiles have lost markets to British mills. In Delhi the Mughal emperor Bahadur Shah Zafar, a poet in his eighties, lives on a Company pension in the Red Fort.",
  why: "British writers called it the Sepoy Mutiny; Indian nationalists later called it the First War of Independence. It was the largest armed challenge to any European empire in the 19th century, and its failure reshaped British rule and Indian politics for ninety years.",
  meters: [
    { n: "Company power", d: "British ability to hold territory, move troops and keep Indian allies." },
    { n: "Rebel strength", d: "The soldiers, guns, money and popular support behind the rising." },
    { n: "Rebel unity", d: "Coordination among sepoy regiments, the Mughal court, princes and landholders, who share an enemy and little else." }
  ],
  start: [70, 30, 40],
  ids: [
    { k: "a", n: "Sepoy of the Bengal Army", w: 1.0,
      d: "A farmer's son from a village in Awadh, twelve years a trooper in the 3rd Light Cavalry. Your pay has not risen in decades, new rules can send you overseas against your religious custom, and the Company has just annexed your homeland.",
      pos: "Sepoys are the Company's power in India and the rebellion's only trained army. Regiments choose their own leaders once British officers are gone, which gives soldiers a voice and makes unified command difficult.",
      fate: "Most of the Bengal Army's regular infantry regiments mutinied or were disbanded. Captured sepoys were hanged or tied to cannon and blown apart. The rebuilt army recruited from Punjab and Nepal and kept one British soldier for every two or three Indian ones." },
    { k: "b", n: "Landholder of Awadh", w: 1.1,
      d: "Your family has held a fort and the revenue rights of forty villages for generations, a position called taluqdar. After annexation in 1856 Company officers awarded many of your villages to the village proprietors and assessed heavy taxes on the remainder.",
      pos: "Landholders command armed retainers and the loyalty of the countryside. When Awadh's taluqdars joined, a mutiny became a popular war across an entire province.",
      fate: "Awadh's landholders fought through 1858. The British then reversed policy. Taluqdars who submitted received their estates back with stronger titles than before, and became pillars of British rule until 1947." },
    { k: "c", n: "Delhi banker", w: 0.8,
      d: "You head a family firm that lends to nobles, merchants and Company officers alike. Your wealth is in account books and bills of exchange, and it needs open roads and enforceable contracts.",
      pos: "Armies need pay. The rebel government in Delhi has no treasury and turns to the city's bankers for loans, by request and then by force.",
      fate: "Delhi's merchants were squeezed by rebel levies, then plundered by British prize agents after the city fell. The entire population was expelled for months. Hindu residents were allowed back in early 1858, Muslims mostly not until 1859." },
    { k: "d", n: "Lady of the Mughal court", w: 0.9,
      d: "You serve in the household of Zinat Mahal, the emperor's youngest wife, inside the Red Fort. The Company has announced that Zafar's heirs will lose the imperial title and leave the palace when he dies.",
      pos: "The emperor's household supplies the rebellion's legitimacy: orders issued in his name are obeyed by Hindus and Muslims alike. It has no money and no control over the regiments camped in its gardens.",
      fate: "Zafar was tried by a military court and exiled to Rangoon, where he died in 1862. Two of his sons and a grandson were shot by a British officer after surrendering. The Mughal dynasty, which had reigned since 1526, ended." },
    { k: "e", n: "Sikh soldier from Punjab", w: 1.0,
      d: "You fought the Company in 1849, when its Bengal sepoys helped conquer your kingdom. Now a British officer offers good pay, and a share of Delhi's plunder, to men who will march against those same sepoys.",
      pos: "Punjab was conquered only eight years ago and holds the largest British garrison. If Punjabis join the rising the Company loses the north; if they enlist, it gains the army that retakes Delhi.",
      fate: "Punjabi Sikh, Muslim and Pathan recruits, with Gurkhas from Nepal, formed a large part of the force that stormed Delhi. The British afterward classed them as 'martial races' and drew a large share of the Indian Army from Punjab until 1947." }
  ],
  chapters: [
    { date: "Meerut and Delhi, May 10 to 11, 1857", h: "The cartridges at Meerut",
      txt: "The army is issuing a new rifle. Its paper cartridges, which soldiers tear open with their teeth, are rumored to be greased with cow and pig fat, offensive to Hindus and Muslims alike. At Meerut, 85 cavalrymen who refuse them are sentenced to ten years' hard labor and shackled in front of their regiments. The next evening, Sunday May 10, their comrades free them, kill several British officers and civilians, and ride through the night to Delhi, 40 miles away. At dawn they are under the emperor's balcony asking him to lead them.",
      opts: [
        { t: "Proclaim the emperor and join the rising",
          bg: "Zafar hesitated, then gave the sepoys his blessing; they had left him little choice. The Mughal name still carried authority across north India, and coins and orders were issued in it. Within weeks garrisons from the edge of Punjab to Bihar had mutinied and marched toward Delhi.",
          m: "A rising led by the emperor is a war to restore a legitimate government, with Hindus and Muslims on the same side. It also fixes the rebellion's capital in a city that is hard to supply and easy to besiege.",
          e: [-8, 10, 6], f: "ab", v: "e" },
        { t: "Stay loyal to the Company",
          bg: "Most of India did not rebel. The Bombay and Madras armies stayed largely quiet. The rulers of Hyderabad, Gwalior and the Sikh states of Punjab backed the British, calculating that the Company would win or that a Mughal revival threatened them. The governor-general later called such princes breakwaters in the storm.",
          m: "Each loyal ruler and regiment narrows the rebellion to the Ganges plain. Loyalty is also rewarded afterward with land, titles and military careers.",
          e: [10, -6, -4], f: "e", v: "ab" },
        { t: "Wait, and protect your own district",
          bg: "Many landholders, merchants and townspeople watched to see who was winning. Some sheltered British refugees and rebel officers in the same month. Local power holders used the collapse of authority to settle old disputes over land.",
          m: "Waiting is safe for a household and fatal for a rebellion, which needs revenue and recruits quickly, before reinforcements arrive by sea.",
          e: [2, -2, -6], f: "cd", v: "" }
      ],
      tide: "Delhi fell to the sepoys on May 11. Within weeks the garrisons at Lucknow, Bareilly, Kanpur and Jhansi rose. British authority vanished across the upper Ganges plain, while Punjab, Bengal and the south stayed under control.",
      d: [-14, 20, 4] },
    { date: "Delhi, June to August 1857", h: "A government in the Red Fort",
      txt: "Tens of thousands of sepoys crowd into Delhi. A small British force with Punjabi allies camps on the ridge north of the walls from June 8; for weeks it is the besiegers who are under attack. Inside, soldiers go unpaid, gunpowder runs short, and regiments obey only their own officers. Princes compete for commands. A general named Bakht Khan arrives in July with a disciplined brigade and a treasury. At Kanpur, the killing of British captives, women and children among them, is answered by British columns that hang villagers along their line of march.",
      opts: [
        { t: "Build one command and a working treasury",
          bg: "The rebels created a Court of Administration with ten members, six chosen by the army and four by civil departments, deciding by majority vote. Bakht Khan was named commander in chief. To keep Hindu and Muslim soldiers together, the emperor banned cow slaughter at Bakr-Id, the festival of sacrifice. Rival princes undermined the general, and bankers resisted forced loans.",
          m: "A paid, coordinated army could have destroyed the small force on the ridge before siege guns arrived in September. This was the rebels' best opportunity, and it depended on politics inside the walls.",
          e: [-4, 8, 14], f: "ad", v: "" },
        { t: "Carry the war outward",
          bg: "The rebellion's leaders issued proclamations inviting princes, landholders, merchants and artisans to join, promising lower taxes and posts reserved for Indians. Letters went to the rulers of Rajputana and to Punjab. Few columns left Delhi, however. Meanwhile the telegraph and the Grand Trunk Road let the British disarm suspect regiments in Punjab before they could act.",
          m: "If Punjab or the central Indian states had risen, the British on the ridge would have been cut off. Staying on the defensive let the Company fight one city at a time.",
          e: [-10, 10, 4], f: "ab", v: "" },
        { t: "Open talks with the British",
          bg: "Zinat Mahal and the emperor's physician sent messages to the British camp offering to open a gate in exchange for guarantees for the royal family. British commanders, confident of reinforcement and bent on punishment, declined to bargain.",
          m: "Secret negotiation protects those who conduct it if the city falls. Inside the walls, rumors of it destroy trust between the palace and the soldiers.",
          e: [6, -6, -8], f: "cd", v: "a" }
      ],
      tide: "The Court of Administration never mastered the regiments. On September 14 British and Punjabi troops, about 9,000 strong with a siege train, breached the walls, and after six days of street fighting the city was theirs. The emperor surrendered at Humayun's tomb.",
      d: [8, -4, -10] },
    { date: "Awadh and central India, 1858", h: "After Delhi",
      txt: "The war moves east and south. In Lucknow, Begum Hazrat Mahal rules Awadh in the name of her young son and holds the city until March 1858. Rani Lakshmibai of Jhansi, whose state the Company had annexed, dies in battle near Gwalior in June. In November 1858 Queen Victoria's proclamation announces the end of Company rule. It promises to respect religion and the rights of princes, renounces further annexations, and offers amnesty to rebels who killed no British subjects.",
      opts: [
        { t: "Fight on with the Begum of Awadh",
          bg: "Hazrat Mahal answered the queen with her own proclamation, asking why anyone should trust promises from a power that had broken its treaties with Awadh. Her forces and those of Tantia Tope fought a mobile war through 1858 and into 1859. Tantia Tope was captured and hanged in April 1859.",
          m: "Continued resistance raises the price of reconquest and pushes the British toward generous terms for landholders. It cannot recover Delhi or Lucknow without allies who never came.",
          e: [-6, 10, 6], f: "ab", v: "e" },
        { t: "Accept the queen's amnesty",
          bg: "The proclamation of 1858 was aimed at princes and landholders. It promised to respect the princes' rights. Canning soon allowed their adopted heirs to succeed, and returned confiscated estates in Awadh to taluqdars who submitted. Most did. The British had concluded that these men, treated as enemies before 1857, were their most useful allies.",
          m: "Submission saves estates and lives and ends the war. It also binds India's old elites to British rule for the next ninety years.",
          e: [8, -8, -4], f: "bce", v: "" },
        { t: "Cross into Nepal",
          bg: "Hazrat Mahal, Nana Sahib and thousands of followers retreated into the Nepalese foothills at the end of 1858. Nepal's ruler, who had sent Gurkha troops to help the British, gave the Begum asylum. She refused a British pension and died in Kathmandu in 1879.",
          m: "Exile preserves a claim and refuses legitimacy to the victors. It removes the leaders from the country they hoped to free.",
          e: [2, -4, -2], f: "d", v: "" }
      ],
      tide: "Organized resistance ended in 1859. The Company was abolished, and India passed under the direct rule of the British monarch and Parliament.",
      d: [14, -16, -6] }
  ],
  outcomes: [
    { k: "hindustan", t: (a, b, c) => b >= 58 && c >= 50, title: "Hindustan restored",
      txt: "A coordinated rebel army destroys the force on the Delhi ridge, and Punjab or the central Indian states change sides. The British hold Calcutta, Bombay and Madras and little between them. A confederation under the Mughal emperor governs the north. It must still reconcile sepoy councils, princes and landholders, and prepare for the army Britain will send by sea.",
      how: "Needs the rebels to be both strong and united under one command. Open mainly to soldiers and landholders who commit early and keep fighting." },
    { k: "stalemate", t: (a, b) => a <= 62 && b >= 50, title: "A costly stalemate",
      txt: "The rebellion is contained and cannot be crushed quickly. Facing a long war, the British government negotiates: Awadh is returned to its ruling house, annexed states are restored, and the emperor keeps his title. Company rule ends on terms that leave Indian rulers with far more autonomy than they held after 1858.",
      how: "Needs the rebels to stay strong without ever achieving unity. A long war of this kind was what British ministers most feared." },
    { k: "hist", hist: true, t: () => true, title: "Direct rule by the British monarch",
      txt: "This is close to the recorded outcome. Delhi fell in September 1857 and the last rebel forces in 1859. Deaths among Indians from fighting, reprisals and famine ran into the hundreds of thousands; estimates vary widely. The Government of India Act of 1858 replaced the Company with direct rule. The British kept the princes as allies, ended annexation, avoided open interference in religion, and reorganized the army so that it could not rebel again.",
      how: "The recorded course: a rebellion strong in one region, without a single command, facing an empire that could bring soldiers from elsewhere." }
  ],
  analysis: {
    drivers: [
      { h: "Annexation and dispossession", t: "The takeover of Awadh in 1856 and the Doctrine of Lapse told every ruler and landholder that treaties gave no security. The Awadh land settlement turned the sepoys' own families into aggrieved parties." },
      { h: "An army with grievances", t: "Sepoys faced stagnant pay, loss of allowances, service overseas, and officers who no longer spoke their languages. The cartridge was the occasion; the causes had accumulated for years." },
      { h: "Fear for religion", t: "Missionary preaching, new laws on inheritance and widow remarriage, and rumors of contaminated flour and cartridges persuaded many Hindus and Muslims that the Company planned forced conversion." },
      { h: "Economic strain", t: "High land taxes, the decline of handloom weaving against British cloth, and the ruin of princely households that had employed soldiers and artisans left many with nothing to lose." }
    ],
    why: "The rebels had numbers and popular support in the Ganges plain. They lacked a single command, a treasury and a plan beyond holding Delhi. The rising stayed within the Bengal Army's recruiting grounds. Punjab, Nepal, Hyderabad and the southern armies supplied the British with soldiers, and the telegraph and sea routes brought reinforcements, including regiments diverted from an expedition to China.",
    alt: [
      "If the British commander at Meerut had pursued the mutineers on the night of May 10, they might never have reached Delhi, and the rising might have stayed a local affair.",
      "If the rebels had overrun the Delhi ridge in June or July, when the besiegers were outnumbered many times over, Punjab's loyalty would have been tested severely.",
      "If the Sikh states and the Nizam of Hyderabad had joined, the Company would have lost its recruiting base and its hold on the south. Their memory of Mughal rule, and of the sepoys' part in conquering Punjab, weighed against it.",
      "If the British had kept annexing states after 1858, they would have faced the next crisis without princely allies. The victors changed policy because the rebellion had frightened them."
    ],
    debate: "British accounts long treated 1857 as a military mutiny. V. D. Savarkar in 1909 named it a war of independence. Eric Stokes and Rudrangshu Mukherjee examined the rural revolt and found peasants and landholders acting on local grievances as much as national ones. Ranajit Guha and the Subaltern Studies historians read it as an insurgency with its own political logic. William Dalrymple, using the Delhi palace's Urdu and Persian records, shows a city whose residents suffered at the hands of both armies."
  }
},

/* ───────────── KYOTO / EDO 1868 ───────────── */
{
  id: "kyoto1868", year: "1868", place: "Kyoto and Edo", native: "京都・江戸", ink: "#5a3a9a",
  event: "The Meiji Restoration",
  tags: ["Modernization under foreign pressure", "East Asia", "19th century"],
  intro: "For 250 years the Tokugawa shoguns have governed Japan from Edo, while the emperor lives secluded in Kyoto and some 260 regional lords, the daimyo, rule their own domains. Foreign trade is confined to a few ports. In 1853 an American squadron under Commodore Perry anchors near Edo and demands open harbors. Japan's leaders know that Britain defeated China in the Opium War a decade earlier. Treaties signed in 1858 open ports, take tariffs out of Japan's control, and exempt foreigners from Japanese courts. Prices soar as gold flows out. Samurai are in debt to merchants, and peasants, four fifths of the population, carry the tax burden.",
  why: "Within one generation Japan replaced a hereditary military government with a centralized state, an industrial economy and a conscript army, and kept its independence while much of Asia was being colonized. It then built a colonial empire of its own.",
  meters: [
    { n: "Shogunate authority", d: "The Tokugawa government's command over the lords, the treasury and its own retainers." },
    { n: "Loyalist coalition", d: "The alliance of Satsuma, Chōshū and Kyoto nobles acting in the emperor's name." },
    { n: "Foreign pressure", d: "The risk that Western powers intervene with gunboats, loans or advisers and take a share of sovereignty." }
  ],
  start: [65, 35, 50],
  ids: [
    { k: "a", n: "Chōshū samurai", w: 1.1,
      d: "A low-ranking retainer of the Chōshū domain in the far west, educated at a private academy whose teacher the shogunate executed in 1859. You carry two swords and a stipend too small to live on.",
      pos: "Young samurai of the outer domains supply the movement's fighters and, later, the new government's leaders. Chōshū has already armed commoners in mixed rifle units, which breaks with status rules.",
      fate: "Men of this background, such as Itō Hirobumi and Yamagata Aritomo, governed Japan for forty years. The samurai class they came from lost its stipends and its swords by 1876, and the last samurai revolt, in Satsuma in 1877, was defeated by a conscript army of commoners." },
    { k: "b", n: "Tokugawa retainer in Edo", w: 1.1,
      d: "A hatamoto, a direct retainer of the shogun, with a hereditary post in the finance office. You have read Dutch books on gunnery, and you know how thin the treasury is.",
      pos: "Shogunate officials control foreign relations, the largest landholdings and the best navy in Japan. Many are reformers; their handicap is a government built to prevent change.",
      fate: "The Tokugawa house was reduced to a single domain rated at 700,000 koku of rice at Shizuoka, a fraction of its former lands. Many retainers followed it into poverty. Others, such as Katsu Kaishū and Enomoto Takeaki, later served as ministers in the Meiji government." },
    { k: "c", n: "Heir to an Osaka merchant house", w: 0.9,
      d: "Your family brokers rice and lends to daimyo, several of whom will never repay. As the eldest daughter with no brothers, you manage the accounts and will bring in a husband to carry the family name. The law ranks merchants below peasants.",
      pos: "Merchants hold the country's liquid wealth. Both the shogunate and its enemies need loans, and the house that backs the winner will be the new state's banker.",
      fate: "The Mitsui house financed the imperial army in 1868 and became one of the great business combines of modern Japan. Many older Osaka lenders were ruined when the new government repudiated much daimyo debt in the 1870s." },
    { k: "d", n: "Village headman's widow", w: 0.7,
      d: "You have kept the tax registers for a silk-raising village in the eastern hills since your husband's death. The opening of the ports doubled the price of raw silk and tripled the price of rice.",
      pos: "Peasants pay for whichever government rules. They have no part in high politics, yet uprisings calling for 'world renewal' peaked in 1866 and warned both sides that the countryside was restless.",
      fate: "The land tax of 1873 gave farmers title to their fields and demanded 3 percent of land value in cash each year, whatever the harvest. Protests forced a cut to 2.5 percent in 1877. Tenancy rose over the following decades, and conscription took farmers' sons." },
    { k: "e", n: "Woman of an Aizu samurai family", w: 0.9,
      d: "Your domain in the northeast has guarded Kyoto for the shogun since 1862, and your brothers have fought Chōshū men in its streets. You were trained with the halberd, as daughters of your rank are.",
      pos: "Aizu's loyalty to the Tokugawa makes it the main target of the new government's army. Its fate will show what the victors intend for those who resisted.",
      fate: "Aizu's castle fell in November 1868 after a month's siege in which women of samurai families fought on the walls. The domain was abolished and its people were resettled on poor land in the far north. Yamamoto Yae, who defended the castle with a rifle, later helped build a Christian school in Kyoto that became Dōshisha University and served as an army nurse." }
  ],
  chapters: [
    { date: "Japan, 1853 to 1864", h: "Black ships",
      txt: "The shogunate signs the treaties without the emperor's approval, and its chief minister is assassinated outside Edo Castle in 1860. Young samurai gather in Kyoto under the slogan 'revere the emperor, expel the barbarians.' In 1863 Chōshū's shore batteries fire on foreign ships in the Shimonoseki strait, and a British squadron bombards Satsuma's capital, Kagoshima. A year later a fleet of four nations destroys Chōshū's guns.",
      opts: [
        { t: "Expel the foreigners by force",
          bg: "Expulsion was the emperor Kōmei's own wish and a way to attack the shogunate for weakness. Activists assassinated officials and foreigners. The bombardments of 1863 and 1864 convinced the leaders of Satsuma and Chōshū that Western guns could not be beaten yet. Both domains bought British rifles. Both had sent students to London in secret, Chōshū in 1863 and Satsuma in 1865.",
          m: "Attacks on foreigners bring the reprisals and indemnities that reduced China's sovereignty. They also discredit the shogunate, which must pay for incidents it cannot prevent.",
          e: [-6, 8, 12], f: "a", v: "cd" },
        { t: "Open the country and learn, under the shogunate",
          bg: "Officials such as Katsu Kaishū argued that Japan needed a navy, foreign trade to pay for it, and time. The shogunate founded an institute for Western books, a naval school at Nagasaki, and an ironworks at Yokosuka with French engineers, and sent embassies to America and Europe.",
          m: "Managed opening lowers the danger of war and builds capacity. It keeps the Tokugawa in charge of the process, which rival domains will not accept for long.",
          e: [10, -4, -4], f: "bc", v: "a" },
        { t: "Unite the emperor's court and the shogunate",
          bg: "Moderates proposed joining imperial prestige to Tokugawa administration. The emperor's sister, Princess Kazunomiya, married the shogun in 1862, and great lords were invited into policy discussions. The price demanded in Kyoto was a promise to expel the foreigners, which the shogunate could not keep.",
          m: "Union could have given Japan one voice in foreign affairs. It also admitted that the shogun needed the emperor's sanction, an admission that others would use against him.",
          e: [4, 2, -2], f: "e", v: "" }
      ],
      tide: "After the bombardments, the slogan of expulsion gave way to 'rich country, strong army.' The shogunate sent an army to punish Chōshū in 1864, and the domain submitted for the moment.",
      d: [-8, 8, 4] },
    { date: "Japan, 1866 to 1867", h: "The alliance of the west",
      txt: "In 1866 Satsuma and Chōshū, former enemies, sign a secret alliance arranged by Sakamoto Ryōma of Tosa. A second shogunate expedition against Chōshū is beaten by smaller forces with modern rifles. Rice prices set off riots in Edo and Osaka. The new shogun, Tokugawa Yoshinobu, reforms his army with French advice. In autumn 1867 crowds dance through the cities chanting 'ee ja nai ka', roughly 'why not?', as paper charms are said to fall from the sky.",
      opts: [
        { t: "Overthrow the Tokugawa by arms",
          bg: "Leaders of Satsuma and Chōshū, with the Kyoto noble Iwakura Tomomi, concluded that the Tokugawa house would dominate any new arrangement unless stripped of its lands. They obtained a secret imperial order, of doubtful authenticity, to attack the shogun. The emperor Meiji had succeeded his father in early 1867, aged fourteen.",
          m: "A military solution ends Tokugawa primacy for good and concentrates power in a few men from two domains. It risks a long civil war while foreign fleets watch.",
          e: [-10, 12, 2], f: "a", v: "be" },
        { t: "Support a peaceful return of power to the emperor",
          bg: "The Tosa domain proposed that the shogun hand governing authority back to the emperor and that a council of lords, with an assembly below it, decide policy. Yoshinobu agreed on November 9, 1867. He expected to preside over the council as the greatest landholder in Japan.",
          m: "This would create a federal state with the Tokugawa as first among equals and no civil war. Satsuma and Chōshū saw it as the old regime under a new name and moved to prevent it.",
          e: [16, -8, -4], f: "bc", v: "a" },
        { t: "Defend the shogunate with French help",
          bg: "The French minister Léon Roches offered instructors, engineers and a plan for a centralized Tokugawa state, while British diplomats leaned toward Satsuma and Chōshū. A French military mission arrived in 1867. A large French loan, to be secured on trading and mining rights in the northern island, was discussed and fell through.",
          m: "Foreign money and arms could have won the war for the shogunate. Mortgaging territory to one great power while its rival backed the other side is how countries were partitioned in this period.",
          e: [10, -6, 12], f: "be", v: "ad" }
      ],
      tide: "On January 3, 1868, troops of Satsuma, Tosa, Aki, Owari and Echizen seized the palace gates in Kyoto and a decree abolished the shogunate. Yoshinobu's forces marched on Kyoto and were defeated in four days at Toba and Fushimi by an army a third their size.",
      d: [-12, 14, -2] },
    { date: "Edo and the northeast, 1868 to 1869", h: "The road to Edo",
      txt: "The imperial army marches east under a brocade banner that marks its opponents as enemies of the emperor. Yoshinobu retires to a temple. Edo, a city of a million people, awaits attack. In the northeast, Aizu and some thirty other domains form a league against what they call the usurpation of Satsuma and Chōshū. In Kyoto the young emperor issues a Charter Oath promising public discussion and knowledge sought throughout the world.",
      opts: [
        { t: "Negotiate the surrender of Edo",
          bg: "Katsu Kaishū, for the Tokugawa, and Saigō Takamori, commanding the imperial army, met in Edo in April 1868. Katsu offered the castle and the fleet in return for Yoshinobu's life and the survival of the Tokugawa house. The British minister had warned Saigō against attacking a ruler who had already submitted. The castle changed hands in May without fighting.",
          m: "A peaceful handover spares the largest city in Japan and deprives foreign powers of a reason to intervene. It lets former Tokugawa officials serve the new state.",
          e: [0, 2, -8], f: "bc", v: "" },
        { t: "Resist in the northeast",
          bg: "The northern league fought through the summer and autumn of 1868. Aizu's castle fell in November. Enomoto Takeaki took the Tokugawa fleet to Hokkaido, where officers elected him president of a short-lived state, with French advisers, until June 1869.",
          m: "Resistance defends honor and the principle that two domains should not monopolize the emperor. It prolongs a war the north cannot win and invites foreign involvement.",
          e: [6, -6, 8], f: "e", v: "ad" },
        { t: "Take Edo by storm and destroy the Tokugawa",
          bg: "Hardliners in the imperial army wanted Yoshinobu's head and the confiscation of all Tokugawa land. An assault was set for April 7. Edo's wooden districts would have burned, and the foreign settlement at Yokohama lay a day's march away.",
          m: "Total victory removes any Tokugawa role in the future. It destroys the city's wealth and administrators and gives foreign powers grounds to land troops.",
          e: [-8, 8, 10], f: "a", v: "bcde" }
      ],
      tide: "Edo Castle was surrendered in May 1868 and the city was renamed Tokyo, 'eastern capital.' The civil war ended at Hakodate in June 1869 with about 8,000 dead, a low figure for a change of regime.",
      d: [-12, 10, -6] }
  ],
  outcomes: [
    { k: "divided", t: (a, b, c) => c >= 68, title: "A country divided among patrons",
      txt: "The civil war drags on, with France supplying one side and Britain the other. Loans are secured on customs revenue and territory, foreign troops guard the treaty ports, and Japan's sovereignty is reduced in the way China's was after 1860. Unification, if it comes, comes later and on worse terms.",
      how: "Needs foreign pressure to keep rising: attacks on foreigners, foreign loans, a long war. Both sides knew this danger and stepped back from it." },
    { k: "council", t: (a) => a >= 52, title: "A council of lords under Tokugawa presidency",
      txt: "The shogun's title disappears and the Tokugawa house remains the largest power in a federation of domains under the emperor. Reform continues at a slower pace, since each lord keeps his army and revenue. The domains and the samurai class, which the Meiji leaders abolished within a decade, last much longer.",
      how: "Needs the shogunate to keep its authority through managed reform and a peaceful handover. Tokugawa officials and the merchants who financed them had the most influence over it." },
    { k: "hist", hist: true, t: () => true, title: "Restoration of imperial rule",
      txt: "This is close to the recorded outcome. A small group from Satsuma and Chōshū governed in the emperor's name. They abolished the domains in 1871, introduced conscription and a cash land tax in 1873, ended samurai stipends in 1876, and granted a constitution in 1889. Foreigners' exemption from Japanese courts ended in 1899. The same state annexed the Ryukyu kingdom in 1879, colonized Ainu land in Hokkaido, took Taiwan in 1895 and annexed Korea in 1910.",
      how: "The recorded course: two strong domains, a shogun unwilling to fight to the end, and a shared fear of foreign intervention." }
  ],
  analysis: {
    drivers: [
      { h: "The foreign threat", t: "China's defeats showed what refusal could cost. The treaties of 1858 damaged the shogun's standing, since his full title meant 'barbarian-subduing generalissimo.'" },
      { h: "A commercial society inside a status order", t: "Two centuries of peace had produced national markets, high literacy and wealthy merchants, while samurai incomes were fixed in rice. Rank and wealth no longer matched." },
      { h: "Strong outer domains", t: "Satsuma and Chōshū had repaired their finances in the 1830s and 1840s through monopolies and debt reform, and could afford rifles and steamships." },
      { h: "A second source of legitimacy", t: "The emperor had reigned without ruling for centuries. Scholars of the 'national learning' and Mito schools had taught that the shogun governed only by imperial delegation, which gave opponents a lawful language." }
    ],
    why: "The change was quick and comparatively cheap in lives because both sides shared a fear of foreign intervention and accepted the emperor's authority. Yoshinobu declined to fight to the end, and the agreement between Katsu and Saigō saved Edo. The victors then dropped the anti-foreign program that had brought them to power and adopted the opening policy of the government they had overthrown.",
    alt: [
      "If the shogunate had crushed Chōshū in 1866, a reformed Tokugawa state with French advisers was a realistic prospect.",
      "If Yoshinobu's plan of November 1867 had been allowed to work, Japan might have become a federation of domains with a deliberative council, closer to the German Empire of 1871 than to a centralized state.",
      "If either side had accepted large foreign loans and troops, the war could have ended with treaty ports under foreign administration, as happened in China.",
      "If Edo had been stormed, the new government would have inherited a ruined capital and lost the Tokugawa officials who staffed its early ministries."
    ],
    debate: "Japanese Marxist historians of the 1930s divided over whether 1868 was an incomplete bourgeois revolution or the founding of an absolutist state. Barrington Moore classed it as a revolution from above. Thomas C. Smith and later Mitani Hiroshi stress how much the Meiji state owed to Tokugawa society and how little blood was shed. Historians of Okinawa, Hokkaido and Korea examine the same period as the beginning of Japanese colonialism."
  }
},

/* ───────────── WUCHANG 1911 ───────────── */
{
  id: "wuchang1911", year: "1911", place: "Wuchang (Wuhan)", native: "武昌", ink: "#8a6a00",
  event: "The Xinhai Revolution",
  tags: ["From empire to republic", "East Asia", "20th century"],
  intro: "The Qing dynasty, founded by Manchu rulers from the northeast, has governed China since 1644. Defeat by Japan in 1895 cost an indemnity of 230 million taels of silver, and the foreign occupation of Beijing in 1900 added another of 450 million. After 1901 it began the New Policies: modern schools in place of the classical examinations, a New Army drilled on foreign models, and elected provincial assemblies, with a constitution promised for the future. Each reform created a group with its own ambitions. Students returned from Japan as republicans, officers read forbidden newspapers, and assemblymen demanded a parliament at once. In May 1911 the regent appoints a cabinet of thirteen ministers in which only four are Han Chinese and seven are imperial kinsmen, then nationalizes provincial railways using foreign loans.",
  why: "The uprising at Wuchang ended an imperial system more than two thousand years old and founded one of the first republics in Asia. It did so through a bargain that left the army's commanders in control, and the question of who should hold power stayed open for decades.",
  meters: [
    { n: "Qing authority", d: "The dynasty's hold over provinces, revenue and its own armies." },
    { n: "Revolutionary momentum", d: "Provinces, troops and public opinion declaring for a republic." },
    { n: "Yuan Shikai's weight", d: "How far the outcome depends on the Beiyang Army, the best force in China, and the general it obeys." }
  ],
  start: [55, 35, 40],
  ids: [
    { k: "a", n: "New Army soldier", w: 0.9,
      d: "A literate farmer's son in the Engineering Battalion of the Hubei New Army, stationed at Wuchang. You joined a soldiers' reading society whose members pass around revolutionary newspapers. You once cut off your queue, the braid the Qing require of men, and were punished for it.",
      pos: "The New Army was created to save the dynasty. In Hubei several thousand of its soldiers have joined revolutionary societies, which puts rifles and an arsenal within the movement's reach.",
      fate: "New Army units carried out the uprisings of 1911. Their officers became the military governors of the provinces, and in the following decade many of those governors ruled as independent warlords." },
    { k: "b", n: "Provincial assemblyman", w: 1.2,
      d: "A degree holder from a landowning family, elected to the Hubei Provincial Assembly in 1909 by a small propertied electorate. You invested in the provincial railway company, and you signed three petitions asking for a parliament.",
      pos: "Gentry and merchants run local finance, schools and militias. In 1911 their decision to side with the uprising, in province after province, turned a mutiny into the collapse of a dynasty with little fighting.",
      fate: "Constitutionalists such as Tang Hualong took civil office in the new provincial governments. They wanted order and their own influence preserved, and most supported Yuan Shikai as the man able to supply it." },
    { k: "c", n: "Revolutionary Alliance organizer", w: 1.0,
      d: "You studied in Tokyo, where you joined Sun Yat-sen's Revolutionary Alliance in 1905. You now teach at a girls' school in Hankou and carry messages between cells. You want a republic, land reform and votes for women.",
      pos: "The Alliance supplies the program and the networks among students, overseas Chinese donors and secret societies. It has failed in ten uprisings and has almost no soldiers of its own.",
      fate: "Women formed nursing corps and armed units in 1911. In 1912 the provisional parliament left women's suffrage out of the constitution, and Tang Qunying led activists who forced their way into the chamber in protest. The Alliance became the Nationalist Party, won the elections of 1912 to 1913, and was banned by Yuan Shikai within the year." },
    { k: "d", n: "Manchu banner officer", w: 1.0,
      d: "Your ancestors came south with the conquest, and your family has drawn a stipend from the Jingzhou garrison in Hubei for eight generations. The stipends have shrunk, and revolutionary pamphlets describe your people as foreign occupiers.",
      pos: "Banner garrisons were the dynasty's original guarantee. By 1911 most are poor and badly armed. Their choices are to resist, to negotiate surrender, or to hide who they are.",
      fate: "Banner people were massacred in Xi'an, Wuchang and several other cities in late 1911. The Jingzhou garrison surrendered after a siege. The Republic promised equality among Han, Manchu, Mongol, Hui and Tibetan citizens. Stipends soon stopped, and many Manchus changed their names to avoid discrimination." },
    { k: "e", n: "Hankou merchant", w: 0.9,
      d: "You trade tea and tung oil through the foreign concessions of Hankou and sit on the chamber of commerce. Foreign firms pay lower transit taxes than you do, and the railway loan gives the Hubei line to foreign banks.",
      pos: "Hankou's chamber of commerce paid for militia and supplies during the uprising. Merchants want protection for property and an end to foreign privilege, and will back whoever can deliver calm.",
      fate: "Qing troops burned much of Hankou's Chinese city in early November 1911. Merchants financed the new provincial government and then, across China, generally welcomed Yuan Shikai's promise of order." }
  ],
  chapters: [
    { date: "Wuchang, September to October 10, 1911", h: "The railway and the bomb",
      txt: "In Sichuan, shareholders of the provincial railway refuse nationalization, and on September 7 troops in Chengdu fire on protesters. Hubei regiments are sent west to restore order, which leaves Wuchang thinly held. Two revolutionary societies inside the New Army plan a rising for mid-October. On October 9 a bomb being assembled in the Russian concession at Hankou explodes by accident. Police seize membership lists and execute three men at dawn. Every soldier on those lists expects arrest.",
      opts: [
        { t: "Mutiny tonight",
          bg: "On the evening of October 10 a sergeant of the Engineering Battalion, Xiong Bingkun, led his men to seize the arsenal. Other units joined, and by morning the governor-general had escaped through a hole cut in his compound wall to a gunboat. The mutineers had no senior leader, so they pressed a reluctant brigade commander, Li Yuanhong, into heading a military government.",
          m: "Acting before the arrests turns a doomed conspiracy into control of a major city with an arsenal and a mint. Without known leaders, the rising must borrow authority from officers and gentry who did not plan it.",
          e: [-10, 12, 2], f: "ac", v: "d" },
        { t: "Petition again for a parliament",
          bg: "Constitutionalists had gathered signatures for a parliament in three campaigns during 1910. The regent agreed to convene one in 1913, sooner than first promised, and then named the cabinet of imperial kinsmen. Many assemblymen concluded that the Qing government would never share power voluntarily.",
          m: "A parliament granted in time might have kept the gentry loyal, as constitutional monarchy had in Japan. Each refusal moved respectable opinion closer to the revolutionaries.",
          e: [6, -2, -2], f: "be", v: "" },
        { t: "Warn the governor-general and hold the city",
          bg: "Governor-General Ruicheng had the lists and loyal units, including banner troops. He chose quick executions, which spread panic among the soldiers, then abandoned the city on the first night. A firmer or more lenient commander might have contained the rising.",
          m: "If Wuchang holds, this is the eleventh failed uprising. The railway dispute and the anger at the cabinet remain.",
          e: [12, -8, -2], f: "d", v: "ac" }
      ],
      tide: "Wuchang fell on October 10, and Hanyang and Hankou across the river within two days. On October 22 Hunan and Shaanxi declared independence from the Qing, and other provinces followed week by week.",
      d: [-10, 12, 6] },
    { date: "China, October to December 1911", h: "Provinces and a general",
      txt: "Within seven weeks fourteen provinces leave the dynasty, most by decision of their assemblies and army officers with little bloodshed. The Qing government recalls Yuan Shikai, the general it dismissed in 1909, and makes him prime minister. His Beiyang Army retakes Hankou on November 1, burning much of the city, and Hanyang on November 27. Then he stops and opens talks. Sun Yat-sen, who read of the uprising in a newspaper in Denver, lands in Shanghai on December 25.",
      opts: [
        { t: "Hold Wuhan and widen the provincial revolt",
          bg: "The defense of Hankou and Hanyang cost the revolutionaries thousands of casualties and both cities. It also pinned down the Beiyang Army for six weeks while the south and west changed sides and revolutionary forces captured Nanjing on December 2.",
          m: "Time gained at Wuhan lets the revolt become national. The provinces that secede are led by their own governors and assemblies, who owe the revolutionaries nothing.",
          e: [-8, 10, -6], f: "ace", v: "d" },
        { t: "Open negotiations with Yuan Shikai",
          bg: "Both sides needed a deal. The southern provinces had enthusiasm and no money: foreign powers kept the customs revenue under their own control and refused loans. Yuan had the better army and no wish to die for the Qing. Li Yuanhong and others let him know that the presidency could be his if he secured an abdication.",
          m: "A bargain ends the war quickly and avoids foreign intervention. It hands the republic to a man who had served the dynasty and commands the only army that matters.",
          e: [-6, 2, 12], f: "be", v: "" },
        { t: "Rally to the dynasty's constitutional offer",
          bg: "On November 3 the Qing government issued Nineteen Articles accepting a British-style monarchy, with a cabinet answerable to parliament and no imperial kinsmen as ministers. A year earlier this would have satisfied most reformers. Now it came from a government that had lost half the country.",
          m: "Had the offer held, China would have kept a symbolic emperor as a focus for the loyalty of Mongol and Tibetan elites. Its timing suggested weakness, and few changed sides.",
          e: [12, -6, 2], f: "d", v: "ac" }
      ],
      tide: "Delegates of the seceded provinces elected Sun Yat-sen provisional president at Nanjing, and he took office on January 1, 1912. Talks with Yuan's envoys continued in Shanghai throughout.",
      d: [-14, 14, 12] },
    { date: "Nanjing and Beijing, January to March 1912", h: "The abdication bargain",
      txt: "The Nanjing government has a president, a flag and an empty treasury. Its soldiers are unpaid and its northern expedition is stalled. In Beijing, Yuan's generals telegraph the Qing government demanding a republic, and Manchu princes who object are intimidated; one is killed by a revolutionary's bomb. Sun offers to resign in Yuan's favor if the emperor abdicates and Yuan accepts a republic.",
      opts: [
        { t: "Accept Yuan as president, bound by a constitution",
          bg: "On February 12, 1912, the empress dowager issued the abdication edict for the six-year-old emperor, transferring sovereignty to a republic of five peoples. Sun resigned. The Nanjing assembly elected Yuan and wrote a Provisional Constitution giving parliament and cabinet control over him. He declined to come south, citing a mutiny in Beijing, and took office there on March 10.",
          m: "The bargain spares China a war between north and south and keeps Qing territory together under the new state. Paper limits on a president who controls the army lasted about a year.",
          e: [-4, 0, 10], f: "be", v: "" },
        { t: "Refuse the bargain and march north",
          bg: "Some revolutionaries wanted to defeat the Beiyang Army and found the republic on their own victory. Students and women's units volunteered for a northern expedition. The government could not pay or arm them, the provinces withheld revenue, and foreign banks preferred to lend to Yuan.",
          m: "A military victory would have removed the old army from politics. An attempt without money risked defeat, partition, or intervention by Japan and Russia in Manchuria and Mongolia.",
          e: [-4, 10, -10], f: "ac", v: "be" },
        { t: "Keep the emperor as a figurehead",
          bg: "The reformer Kang Youwei proposed a 'republic with a titular monarch': a ceremonial emperor above an elected government. He feared that without the Qing house, Mongolia and Tibet, which were tied to the dynasty more than to China, would break away. Outer Mongolia had declared independence in December 1911.",
          m: "A figurehead might have eased the transition for non-Han regions and conservatives. After three months of anti-Manchu war, republicans would not accept it.",
          e: [12, -6, 0], f: "d", v: "ac" }
      ],
      tide: "The emperor abdicated on February 12, 1912. Yuan Shikai became provisional president in Beijing in March.",
      d: [-10, 4, 8] }
  ],
  outcomes: [
    { k: "monarchy", t: (a) => a >= 50, title: "A Qing constitutional monarchy",
      txt: "The dynasty survives as a constitutional monarchy with a parliament, either because Wuchang held or because the Nineteen Articles won back the provinces. The emperor reigns in the manner of Japan's or Britain's monarch. Anti-Manchu feeling and provincial autonomy remain, and the first elected parliament inherits the debts and the railway question.",
      how: "Needs the dynasty to keep authority at every step: Wuchang held, a parliament granted, a figurehead emperor accepted. Assemblymen and banner officers had the most influence over it." },
    { k: "south", t: (a, b, c) => b >= 85 && c <= 50, title: "A republic founded from the south",
      txt: "The revolutionary provinces defeat or outlast the Beiyang Army and found the republic on their own terms, with parliament in Nanjing and Sun Yat-sen or Song Jiaoren leading the government. It still has to fund itself, hold the frontier regions, and command provincial armies that answer to their own governors.",
      how: "Needs revolutionary momentum without dependence on Yuan Shikai. The revolutionaries lacked the money for it; only committed organizers and soldiers can attempt it." },
    { k: "hist", hist: true, t: () => true, title: "A republic under Yuan Shikai",
      txt: "This is close to the recorded outcome. Imperial rule ended with little bloodshed and the borders largely intact. The Nationalist Party won the first elections. Its parliamentary leader Song Jiaoren was assassinated in March 1913, and Yuan crushed the southern provinces' 'Second Revolution' that summer. He dissolved parliament in 1914, tried to make himself emperor in 1915, and died in 1916, after which regional commanders divided the country.",
      how: "The recorded course: provinces secede, the revolutionaries run out of money, and the strongest general trades the dynasty for the presidency." }
  ],
  analysis: {
    drivers: [
      { h: "Reforms that armed the opposition", t: "The New Policies created the New Army, the provincial assemblies and a generation of students educated abroad. All three turned against the dynasty that had sponsored them." },
      { h: "Fiscal weakness and foreign control", t: "Indemnities and loans consumed revenue, and foreigners administered the customs. The railway nationalization joined these resentments to the investments of provincial gentry." },
      { h: "Ethnic politics", t: "Revolutionaries cast the Qing as alien Manchu rulers. The cabinet of imperial kinsmen in May 1911 seemed to confirm that Han officials would never be trusted with power." },
      { h: "A lost center", t: "The deaths of the Guangxu Emperor and the Empress Dowager Cixi in November 1908 left a child as emperor and an inexperienced regent, who dismissed Yuan Shikai, the dynasty's ablest general." }
    ],
    why: "The dynasty fell quickly because the provincial elites it relied on deserted it. The republic took the shape it did because the revolutionaries lacked money and an army, foreign powers favored a strong man, and gentry wanted order. Yuan Shikai was acceptable to all of them and loyal to none.",
    alt: [
      "If the bomb had not exploded on October 9, the rising would have come later under its intended leaders, or been betrayed like its predecessors.",
      "If the regent had convened a real parliament in 1910 and left railways to provincial investors, the constitutionalists had little reason to change sides.",
      "If Song Jiaoren had lived to form a cabinet in 1913, China would have tested parliamentary government with a legitimate majority party. Whether Yuan would have tolerated it is doubtful.",
      "If the revolutionary provinces had controlled the customs revenue, they could have paid an army and bargained with Yuan from strength."
    ],
    debate: "Historians in the People's Republic have classed 1911 as a bourgeois democratic revolution that overthrew the monarchy and left imperialism and landlord power in place. Joseph Esherick argued that in Hunan and Hubei the beneficiaries were urban reformist elites. Edward Rhoads recovered the experience of Manchus. Recent scholarship in China and abroad debates the 'great compromise' of the abdication, which transferred a multiethnic empire's territory to the Republic and may explain why China did not break apart as the Ottoman and Habsburg empires did."
  }
},

/* ───────────── PETROGRAD 1917 ───────────── */
{
  id: "petrograd1917", year: "1917", place: "Petrograd", native: "Петроградъ", ink: "#c2181f",
  event: "The Russian Revolution",
  tags: ["War, land and socialism", "Eastern Europe and northern Asia", "20th century"],
  intro: "Russia has been at war with Germany and Austria-Hungary since 1914. By the start of 1917 well over a million of its soldiers are dead and millions more wounded or captured, the railways are failing, and prices in the capital have roughly quadrupled. Tsar Nicholas II commands the army in person from headquarters over 400 miles away and has dismissed every minister the elected Duma trusted. Petrograd holds about 400,000 factory workers, concentrated in huge metal and textile plants, and a garrison of at least 160,000 soldiers, mostly peasant conscripts waiting to be sent to the front. In February the temperature drops, fuel runs short and bakeries close early. Dates follow the Julian calendar then used in Russia, thirteen days behind the Western one.",
  why: "In eight months Russia passed from autocracy through a liberal provisional government to rule by a revolutionary socialist party. Why the middle stage failed is among the most argued questions in modern history.",
  meters: [
    { n: "Government authority", d: "The power of whoever holds office, first the tsar and then the Provisional Government, to be obeyed." },
    { n: "Soviet radicalism", d: "The strength of workers' and soldiers' councils and of the parties demanding all power for them." },
    { n: "War strain", d: "Casualties, desertion, hunger and inflation produced by the war. While it continues, every government weakens." }
  ],
  start: [50, 40, 65],
  ids: [
    { k: "a", n: "Textile worker of the Vyborg district", w: 0.9,
      d: "You tend spinning frames for eleven hours a day and queue for bread before and after. Your husband is at the front. Women are about a third of the city's factory workers now that so many men are conscripted.",
      pos: "Women textile workers began the strikes of February 23 against the advice of every party committee. Factory workers can stop the capital; they cannot govern it without soldiers.",
      fate: "Women won the vote in 1917, among the first in any major country, and the early Soviet state legalized divorce and abortion. Workers' control of factories gave way to one-man management in 1918, and independent unions disappeared." },
    { k: "b", n: "Garrison soldier", w: 1.0,
      d: "A peasant from Tambov province, drafted in 1916 and training in a reserve battalion. You want to go home, and you want the nobleman's land beside your village divided among those who farm it.",
      pos: "The garrison's refusal to fire on February 27 made the revolution. Through 1917 soldiers' committees decide which orders are obeyed, so no government can use force the troops dislike.",
      fate: "Soldiers went home in millions during the winter of 1917 to 1918 and shared out the estates. Many were conscripted again into the Red Army. Peasants kept the land through the 1920s and lost it to forced collectivization from 1929." },
    { k: "c", n: "Kadet lawyer", w: 1.1,
      d: "A member of the Constitutional Democratic Party and of the Duma. You want a parliamentary state under law, victory beside Britain and France, and land reform with compensation, enacted by a properly elected assembly.",
      pos: "Liberals form the first Provisional Government and command the respect of officers and Allied governments. Their voters are a small share of the population.",
      fate: "The Kadets won under 5 percent of the vote for the Constituent Assembly in November 1917. The party was outlawed that December, and two of its leaders were murdered in a hospital in January 1918. Many members joined the White armies or emigrated to Paris, Berlin, Prague and Harbin." },
    { k: "d", n: "Menshevik in the Soviet", w: 1.1,
      d: "A Marxist journalist, back from exile in Siberia, elected to the Petrograd Soviet's executive committee. Your theory says Russia must pass through a long period of capitalist democracy before it is ready for socialism, so socialists should not take power now.",
      pos: "Mensheviks and Socialist Revolutionaries lead the soviets until September and could take power at any time. They choose to support the liberals, and then to join them.",
      fate: "The Mensheviks polled about 3 percent in November 1917. They were harassed, banned, and tried in a show trial in 1931. Their allies the Socialist Revolutionaries won the Constituent Assembly election with roughly 40 percent, and the assembly was closed by force after one day." },
    { k: "e", n: "Army officer", w: 1.1,
      d: "A captain of a Guards regiment, wounded in Galicia in 1915. You swore an oath to the tsar. You believe that if discipline goes, the front goes, and Germany takes whatever it wants.",
      pos: "Officers hold the army's skills and little of its obedience after the Soviet's Order Number One puts units under elected committees. A general who can find reliable troops could still take the capital.",
      fate: "Officers were hunted by their own men in some units in 1917. Thousands joined the anti-Bolshevik White armies. Tens of thousands of others served in the Red Army, under the watch of political commissars, and helped win the civil war." }
  ],
  chapters: [
    { date: "Petrograd, February 23 to March 2, 1917", h: "Bread and bayonets",
      txt: "On International Women's Day, women in the textile mills of the Vyborg district walk out and call the metalworkers next door to join them. The crowds chant for bread. Within two days they also call for an end to the war and to the autocracy, and the city is on general strike. The tsar telegraphs an order to end the disorders by force. On Sunday February 26 troops fire into crowds on Nevsky Prospect and kill dozens.",
      opts: [
        { t: "Join the strike, or refuse to fire",
          bg: "On the morning of February 27 soldiers of the Volynsky regiment, who had done the shooting the day before, killed their commander and went into the streets. By evening most of the garrison had joined the workers. Two bodies formed in the same palace that day: a committee of Duma politicians and a Soviet of workers' and soldiers' deputies. Nicholas abdicated on March 2.",
          m: "The mutiny ends three centuries of Romanov rule in a week. It leaves armed soldiers answering to their own elected committees, so every later government rules by their consent.",
          e: [-12, 10, 0], f: "ab", v: "e" },
        { t: "Back the Duma committee to restore order",
          bg: "Duma leaders had asked the tsar for a government answerable to parliament and been refused. They hesitated to lead a revolt, then formed a Provisional Government of liberals on March 2 with the Soviet's conditional support. It promised civil liberties, an amnesty, and elections to a Constituent Assembly that would decide everything else.",
          m: "A government of known public men reassures officers, officials and the Allies. Its authority depends on the Soviet, which holds the loyalty of the troops: the arrangement called dual power.",
          e: [4, -2, 0], f: "cd", v: "" },
        { t: "Obey the order to suppress the strike",
          bg: "The city commander had police, Cossacks and training battalions. The Cossacks declined to charge, and recruits who had fired on Sunday argued through the night about doing it again. A relief force sent from the front was stopped by railway workers and dissolved.",
          m: "Suppression had worked in 1905, when the army held. If it fails, the men who gave the orders face the soldiers who refused them.",
          e: [12, -8, 2], f: "e", v: "ab" }
      ],
      tide: "The garrison mutinied on February 27 and the tsar abdicated on March 2. The Soviet's Order Number One placed weapons under the control of elected soldiers' committees.",
      d: [-12, 12, 4] },
    { date: "Petrograd, April to July 1917", h: "Peace, land, bread",
      txt: "The Provisional Government keeps Russia in the war and postpones land reform until the Constituent Assembly, whose election it keeps delaying. Lenin returns from Swiss exile in April, crossing Germany in a sealed train, and astonishes his own party by demanding no support for the government and all power to the soviets. Moderate socialists join the cabinet in May. The peasants begin taking land without waiting, and soldiers hear about it in letters from home.",
      opts: [
        { t: "Support the coalition and a new offensive",
          bg: "Mensheviks and Socialist Revolutionaries entered the government to defend the revolution against Germany and to keep the Allies' support. War Minister Kerensky toured the front and launched an offensive on June 18. It collapsed within weeks, with heavy casualties and mass desertion. In early July soldiers and workers demonstrated in arms in Petrograd, demanding that the Soviet take power.",
          m: "The offensive ties the moderate socialists to an unpopular war and to its failure. Bolshevik membership and votes rise through the summer as theirs fall.",
          e: [-4, 8, 10], f: "cde", v: "b" },
        { t: "Press for a general peace now and give land to peasant committees",
          bg: "Left-wing Mensheviks such as Martov and the Socialist Revolutionary minister Chernov urged an immediate armistice proposal to all countries and the transfer of estates to local land committees before the Assembly met. Their own parties' leaders refused, fearing a break with the liberals and the Allies. Germany's likely terms, as 1918 showed, would have been severe.",
          m: "Acting on the two main popular demands could have kept soldiers and peasants behind the moderate socialist majority. It would have split the coalition and possibly the alliance with Britain and France.",
          e: [4, -6, -14], f: "bd", v: "ce" },
        { t: "No support for the government: all power to the soviets",
          bg: "Lenin's April Theses argued that the war was imperialist, that the liberals could never end it, and that the soviets were a higher form of state. The slogan matched what many soldiers and workers were concluding for themselves. After the July demonstrations the government arrested Bolshevik leaders and Lenin hid in Finland.",
          m: "A party outside the government collects every grievance and carries no blame. If the soviets take power, the question becomes which party speaks for them.",
          e: [-10, 12, -2], f: "a", v: "ce" }
      ],
      tide: "The June offensive failed and the front began to dissolve. Kerensky became prime minister in July. The government restored the death penalty at the front and named General Kornilov commander in chief.",
      d: [-8, 10, 8] },
    { date: "Petrograd, August to October 25, 1917", h: "Kornilov and October",
      txt: "In late August General Kornilov orders cavalry toward Petrograd to break the Soviet. Kerensky, who had half encouraged him, declares him a traitor and arms the workers. Railwaymen and agitators stop the troops without a battle. The affair ruins Kerensky with officers and with the left. In September the Bolsheviks win majorities in the Petrograd and Moscow soviets, and Trotsky becomes the Petrograd Soviet's chairman. A national Congress of Soviets is called for October 25. From hiding, Lenin insists the party seize power before it meets.",
      opts: [
        { t: "Back an armed seizure of power in the name of the soviets",
          bg: "The Soviet's Military Revolutionary Committee, led by Bolsheviks, took the bridges, stations and telegraph on the night of October 24 with little resistance, and arrested ministers in the Winter Palace the next night. Two members of Lenin's own central committee, Kamenev and Zinoviev, had opposed the rising in print. When the Congress opened, Mensheviks and most Socialist Revolutionaries walked out in protest, which left the Bolsheviks and their allies with the hall.",
          m: "Seizure before the Congress presents it with a finished fact and a government of one party and its ally. Decrees on peace and land follow within a day and win broad support in the army and the villages.",
          e: [-12, 12, 0], f: "ab", v: "ce" },
        { t: "Insist on a government of all socialist parties",
          bg: "Most delegates to the Congress arrived with instructions to back soviet power shared among socialist parties. Martov proposed negotiations for such a government, and the motion passed unanimously before the walkout. The railway union then forced talks by threatening a strike. Lenin and Trotsky opposed any real sharing of power, and several Bolshevik commissars resigned in protest when the talks failed.",
          m: "A broad socialist coalition would have rested on a clear electoral majority and might have avoided one-party rule. It would have been divided over the war and faced the same German army.",
          e: [6, -8, -6], f: "d", v: "" },
        { t: "Support a military government to restore order",
          bg: "Kornilov's program was martial law in the rear, the death penalty for deserters, and an end to soldiers' committees. Industrialists, many officers and many Kadet leaders welcomed it. His columns halted when railway workers diverted the trains and delegates from the Soviet persuaded the troops, among them Muslim cavalrymen from the Caucasus, that they were being used against the revolution.",
          m: "A dictatorship promised to continue the war and stop land seizures, the two policies the population most rejected. It needed soldiers willing to enforce it.",
          e: [14, -10, 2], f: "e", v: "abd" }
      ],
      tide: "The Bolshevik-led rising took the capital on October 25. The Congress of Soviets approved a Bolshevik government, a decree proposing peace, and a decree transferring land to the peasants.",
      d: [-10, 12, 4] }
  ],
  outcomes: [
    { k: "general", t: (a, b) => a >= 55 && b <= 62, title: "Order under a general",
      txt: "A military government takes the capital, dissolves the soviets and restores the death penalty. It keeps Russia in the war and returns seized estates, so it must fight peasants and deserters across the country. Governments of this kind did rule parts of Russia in the civil war, under Kolchak and Denikin, and failed to win popular support.",
      how: "Needs officers to find soldiers who will obey at each step. In 1917 almost none could." },
    { k: "coalition", t: (a, b, c) => c <= 62 && b <= 85, title: "A socialist coalition and the Constituent Assembly",
      txt: "The moderate socialist majority leaves the war, lets peasant committees take the estates, and governs with other left parties until the Constituent Assembly meets with a large Socialist Revolutionary majority. The republic is poor, has surrendered territory to Germany, and faces hostile generals and impatient Bolsheviks. It also has an elected mandate that no government of 1917 possessed.",
      how: "Needs the war strain to fall before October: peace and land in the summer, then a shared socialist government. The parties leading the soviets could have chosen it." },
    { k: "hist", hist: true, t: () => true, title: "Soviet power under the Bolsheviks",
      txt: "This is close to the recorded outcome. The Bolsheviks held the Constituent Assembly election in November and won under a quarter of the vote; they closed the Assembly in January 1918. They signed a separate peace with Germany in March, giving up Ukraine, the Baltic provinces and about a third of the old empire's population. A civil war of three years followed, with deaths in the millions from fighting, disease and famine, and it ended with a one-party state.",
      how: "The recorded course: the war continues, the moderates share the government's discredit, and one organized party acts first." }
  ],
  analysis: {
    drivers: [
      { h: "Total war", t: "The army mobilized over fifteen million men. Losses, refugees and a broken transport system discredited the monarchy and then every government that continued the war." },
      { h: "Land hunger", t: "Four fifths of the population were peasants who believed land should belong to those who worked it. Soldiers were peasants with rifles." },
      { h: "A concentrated working class", t: "Petrograd's factories were among the largest in the world, which made strikes easy to spread and workers easy to organize." },
      { h: "An autocracy that would not share power", t: "Nicholas II refused a ministry answerable to the Duma to the end, so moderates had no legal channel for change. In the empire's borderlands, from Finland and Ukraine to Central Asia, where a revolt against conscription was crushed in 1916, national movements added their own demands." }
    ],
    why: "The Provisional Government lacked an electoral mandate and control of the troops. It kept fighting a war the population had rejected and delayed the land settlement. The moderate socialists who led the soviets declined to take power and shared the blame. After the Kornilov affair the Bolsheviks were the one large party untainted by the government, with slogans that matched popular demands and a leader determined to act before anyone else could.",
    alt: [
      "If the government had held Constituent Assembly elections in the early summer, a legitimate government dominated by Socialist Revolutionaries would have existed before the Bolsheviks gained their majorities.",
      "If the June offensive had never been launched, the army's collapse and the July crisis would have been slower, though peace would still have required Germany's agreement.",
      "If Kerensky and Kornilov had not fallen out in August, either a dictatorship or a firmer government might have faced the autumn. The affair gave the Bolsheviks arms and credibility.",
      "If Lenin had not returned in April, or had been arrested in July, the party's other leaders would probably have accepted a socialist coalition. Trotsky later wrote that without Lenin there might have been no October."
    ],
    debate: "Soviet historians presented October as the lawful result of class struggle led by the party. Richard Pipes described a coup by a disciplined minority. Social historians such as Alexander Rabinowitch, S. A. Smith and Ronald Suny showed workers and soldiers moving left on their own through 1917, and a Bolshevik party that was open and divided. More recent work studies 1914 to 1921 as one continuous crisis of war and empire and gives more attention to the non-Russian peoples."
  }
}
];
if (typeof module !== "undefined") module.exports = SCENARIOS;
