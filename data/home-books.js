const homeBooks = (() => {
  const rows = `
traffic-people-go-crazy-for-you.jpg|流量|Traffic|fiction|new
the-drifting-soul.jpg|漂泊的灵魂|The Drifting Soul|fiction|coming
global-stock-market-crash.jpg|全球股市崩盘即将到来！|A Global Stock Market Crash Is Coming!|business|new
the-new-life-of-masashi-sotoda.jpg|左田雅志的新生活|The New Life of Masashi Sotoda|fiction|new fiction
chinese-kung-fu-monthly.jpg|中国功夫月刊|The Ultimate Martial Arts Magazine|martial-arts|new
china-north-america-business-journal-2026-05-issue-1.jpg|北美商机月刊（2026年5月·第1期）|China-North America Business Journal (May 2026, Issue 1)|business|new
the-house-that-breathes.jpg|会呼吸的房子|The House That Breathes|fiction|coming fiction
where-are-we-going.jpg|我们要去哪里？|Where Are We Going?|fiction|coming
xingyi-master-li-luoneng.png|形意拳大师——李洛能|Li Luoneng: Master of Xingyi Quan|martial-arts|new featured
america-bankruptcy-coming-of-age-story.jpg|美国，破产也是一种成长|America, Bankruptcy Is a Coming-of-Age Story|business|new
coldness-of-human-nature-loyalty-of-a-dog.jpg|人性的冷漠，狗的忠诚|The Coldness of Human Nature, The Loyalty of a Dog|fiction|new
taiwan-unification-countdown.jpg|台湾统一进入倒计时|Taiwan Unification Enters Countdown|politics|new
within-the-system.jpg|体制内|Within the System|fiction|coming
birthday.jpg|生日|Birthday|fiction|new ebook fiction
go-with-the-flow.jpg|顺其自然|Go With the Flow|fiction|new ebook
dreams-come-true.jpg|美梦成真！|Dreams Come True!|fiction|new ebook fiction
warm-memories-volume-1.png|温暖的记忆（上册）|Warm Memories: Volume I|family|new featured life
today-i-dont-want-to-grow-up.jpg|今天我不想长大，也许明天吧|I Don't Want to Grow Up Today—Maybe Tomorrow|family|coming
escape-from-tibet-dalai-lama-volume-2.jpg|逃离西藏：达赖喇嘛（第二卷）|Escape from Tibet: The Dalai Lama — Volume II|history|new
family-discount-melodrama.jpg|家庭折扣里狗血戏|The Melodrama in Family Discount|fiction|new fiction
my-falun-friends.jpg|我的法轮朋友|My Falun Friends|fiction|new featured
the-kill-line.jpg|斩杀线！|The Kill Line|fiction|new fiction
escape-from-the-tomb-terracotta-warriors.jpg|逃出墓穴：兵马俑|Escape from the Tomb: Terracotta Warriors|fiction|coming
history-of-hong-kong-tycoons.jpg|香港富豪发家史|The Rise of Hong Kong Tycoons|history|new
precious-ignorance.jpg|可贵的无知|Precious Ignorance|history|new featured
where-mom-is-home-is.jpg|妈妈在，家就在|Where Mom Is, Home Is|family|new life
a-familys-new-year-dinner.jpg|一家人的年饭|A Family's New Year Dinner|family|new life
year-i-started-overthinking.jpg|那一年，我开始胡思乱想|The Year I Started Overthinking|children|new ebook kids
porcelain-capital-jingdezhen.jpg|瓷都·景德镇|Porcelain Capital: Jingdezhen|travel|new featured
no-future-for-hong-kong.jpg|没有未来的香港|No Future for Hong Kong|politics|new
china-travel-monthly-chengdu.jpg|中国旅游月刊：成都|China Travel Monthly: Chengdu|travel|new featured
sisterhood-of-classmates.jpg|同窗闺蜜|Sisterhood of Classmates|fiction|new fiction
wisdom-of-a-happy-family-volume-2.jpg|幸福家庭的智慧（第二册）|The Wisdom of a Happy Family — Volume II|family|new ebook life
allure-of-mature-women.jpg|老女人的魅力|The Allure of Mature Women|family|new life
old-maids-of-sanhe-county-volume-2.jpg|三河县的老妈子（下册）|The Old Maids of Sanhe County — Volume Two|history|new featured
behavioral-economics.jpg|行为经济学|Behavioral Economics|business|new kids
billing-day-americas-real-holiday.jpg|账单日：美国真正的节日|Billing Day: America's Real Holiday|society|new
who-am-i-where-am-i-going.jpg|我是谁？到哪里去？|Who Am I? Where Am I Going?|family|new
defiant-incest.jpg|理直气壮的乱伦|Defiant Incest|fiction|new
a-good-man-hu-yaobang.jpg|好人！胡耀邦|A Good Man: Hu Yaobang|history|new featured
lisa-where-are-you.jpg|丽莎！你在哪里？|Lisa! Where Are You?|children|new kids
heart-claimed-by-revolution.jpg|被革命占有的心|The Heart Claimed by Revolution|fiction|new
while-on-earth.jpg|活在人间|While on Earth!|family|new life
last-normal-person-in-this-building.jpg,last-normal-person-in-this-building-2.jpg|这栋楼里最后一个正常人|The Last Normal Person in This Building|fiction|new
cat-conspiracy-theory.jpg,cat-conspiracy-theory-2.jpg|猫咪阴谋论：它们为什么毛茸茸？|The Cat Conspiracy: Why Are They So Fluffy?|children|new kids
this-card-walked-me-through-three-divorces.jpg|这张卡陪我走过三次离婚|This Card Walked Me Through Three Divorces|relationships|new ebook
entering-behavioral-economics.jpg|走进行为经济学|Entering Behavioral Economics|business|new kids
my-gay-friend-volume-1.jpg|我的同性恋朋友：理解、接纳与支持（第一卷）|My Gay Friend: A Scientific Guide to Understanding, Acceptance, and Support — Volume One|society|new
unmasking-musk-2.jpg|揭开马斯克的面具|Unmasking Musk|technology|new
beginners-guide-to-love.jpg|爱情入门指南|A Beginner's Guide to Love|relationships|new life
an-affair-beyond-the-wall.jpg|红杏出墙|An Affair Beyond the Wall|relationships|new
parasites-of-the-red-mansion.jpg|红色大厦的蛀虫|The Parasites of the Red Mansion|politics|new
unwanted-love-triangle.jpg|谁都不想要的三角恋|The Love Triangle Nobody Wanted|relationships|new
development-history-of-peking-opera.jpg|中国京剧发展史|The Development History of Peking Opera|history|new featured
never-ending-monday.jpg,never-ending-monday-2.jpg|永远结束不了的星期一|Never-Ending Monday|fiction|new
change-of-heart.jpg,change-of-heart-2.jpg|移情别恋|A Change of Heart|relationships|new fiction
our-leader-trump-jianguo.jpg|咱们的领袖川建国！|Our Leader Trump Jianguo!|politics|new
meaningless-life-in-the-lying-flat-era.jpg|无意义的人生，躺平的时代！|A Meaningless Life in the Lying Flat Era|family|new
the-date-from-hell.jpg,the-date-from-hell-2.jpg|令人发疯的约会|The Date from Hell|relationships|new fiction
the-musk-who-fell-from-mars.jpg|从火星坠落的马斯克|The Musk Who Fell from Mars|fiction|new
agi-extinction-logic.jpg|冷酷理性的灭绝逻辑：AGI|AGI: The Extinction Logic of Cold Rationality|technology|new kids
`.trim();

  const categoryNames = {
    fiction: ["小说", "Fiction"],
    "martial-arts": ["武术与传统文化", "Martial Arts & Tradition"],
    travel: ["文化与旅行", "Culture & Travel"],
    history: ["艺术与历史", "Art & History"],
    family: ["家庭与成长", "Family & Growth"],
    relationships: ["关系与情感", "Relationships & Emotions"],
    children: ["儿童与科普", "Children & Popular Science"],
    business: ["商业与经济", "Business & Economics"],
    politics: ["政治与时事", "Politics & Current Affairs"],
    society: ["社会与文化", "Society & Culture"],
    technology: ["科学与技术", "Science & Technology"]
  };

  const originalBooks = typeof books !== "undefined" && Array.isArray(books)
    ? books
    : [];

  return rows.split("\n").map(row => {
    const [filenames, titleZh, titleEn, category, shelfNames] = row.split("|");
    const images = filenames.split(",");
    const [categoryZh, categoryEn] = categoryNames[category];

    const original = originalBooks.find(book =>
      book.titleZh === titleZh || book.titleEn === titleEn
    );

    return {
      authorZh: "",
      authorEn: "",
      descriptionZh: "",
      descriptionEn: "",
      ...original,
      id: images[0].replace(/\.(jpg|png)$/i, ""),
      titleZh,
      titleEn,
      category,
      categoryZh,
      categoryEn,
      images,
      groups: shelfNames.split(" ")
    };
  });
})();
