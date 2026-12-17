'use strict';
// id, Chinese and English names, description, local portrait, biography, Commons file
const courtRoster = [
  ["h8", "亨利八世", "Henry VIII", "英格兰国王，1509 至 1547 年在位。六位王后中，有三人的孩子先后继承了王位。", "photos/Henry 8th.jpeg", "Henry_VIII", ""],
  ["aragon", "阿拉贡的凯瑟琳", "Catherine of Aragon", "曾嫁给亚瑟王子，后来成为亨利八世的第一任王后。她与亨利的女儿成为玛丽一世。", "photos/Catherine Of Aragon.jpg", "Catherine_of_Aragon", ""],
  ["anne", "安妮·博林", "Anne Boleyn", "第二任王后，伊丽莎白一世的母亲。她与第五任王后凯瑟琳·霍华德是表姐妹。", "photos/Anne Boleyn.jpg", "Anne_Boleyn", ""],
  ["jane", "简·西摩", "Jane Seymour", "第三任王后，爱德华六世的母亲。她的两位兄弟后来都在幼王的宫廷中掌权。", "photos/Jane Seymour.jpg", "Jane_Seymour", ""],
  ["cleves", "克莱夫斯的安妮", "Anne of Cleves", "第四任王后。婚姻解除后留在英格兰，获称国王的妹妹。", "photos/Anne Of Cleves.jpg", "Anne_of_Cleves", ""],
  ["howard", "凯瑟琳·霍华德", "Katherine Howard", "曾在克莱夫斯的安妮身边担任侍女，后成为第五任王后。肖像身份有争议。", "photos/Katherine Howard.jpg", "Catherine_Howard", ""],
  ["parr", "凯瑟琳·帕尔", "Catherine Parr", "第六任王后。1544 年亨利出征法国期间担任摄政，后来嫁给简·西摩的兄弟托马斯。", "photos/Catherine Parr.jpg", "Catherine_Parr", ""],
  ["h7", "亨利七世", "Henry VII", "1485 年开创都铎王朝，与约克的伊丽莎白成婚。两人的后代将英格兰和苏格兰的继承谱系连在一起。", "portraits/h7.jpg", "Henry_VII_of_England", "King Henry VII.jpg"],
  ["york", "约克的伊丽莎白", "Elizabeth of York", "爱德华四世的长女，亨利七世的王后。她与亨利七世育有四名活到成年的子女。", "portraits/york.jpg", "Elizabeth_of_York", "Elizabeth of York, right facing portrait.jpg"],
  ["ed", "爱德华六世", "Edward VI", "1547 年以九岁之龄即位。1553 年他指定简·格雷为继承人，引发王位争夺。", "portraits/ed.jpg", "Edward_VI", "Edward VI circa 1547-1550.jpg"],
  ["grey", "简·格雷", "Lady Jane Grey", "1553 年 7 月被拥立为英格兰女王，九天后失去王位。传世画像的身份尚有争议。", "portraits/grey.jpg", "Lady_Jane_Grey", "Jane Grey.jpg"],
  ["mary", "玛丽一世", "Mary I", "1553 年取得王位，次年与西班牙的腓力成婚。她与伊丽莎白一世是同父异母的姐妹。", "portraits/mary.jpg", "Mary_I_of_England", "Mary I of England.jpg"],
  ["liz", "伊丽莎白一世", "Elizabeth I", "1558 至 1603 年在位，都铎王朝最后一位君主。她去世后，苏格兰的詹姆斯六世继承英格兰王位。", "portraits/liz.jpg", "Elizabeth_I", "Elizabeth I of England c1585-90.jpg"],
  ["arthur", "亚瑟王子", "Arthur, Prince of Wales", "亨利七世的长子，早于父亲离世。", "portraits/arthur.jpg", "Arthur,_Prince_of_Wales", "Arthur Prince of Wales c 1500.jpg"],
  ["margaret", "玛格丽特·都铎", "Margaret Tudor", "亨利八世的姐姐，苏格兰王后。", "portraits/margaret.jpg", "Margaret_Tudor", "Margaret Tudor.jpg"],
  ["tudor", "玛丽·都铎", "Mary Tudor", "亨利八世的妹妹，法国王后，简·格雷的外祖母。", "portraits/tudor.jpg", "Mary_Tudor,_Queen_of_France", "Mary Tudor queen of France.jpg"],
  ["fitzroy", "亨利·菲茨罗伊", "Henry FitzRoy", "里士满和萨默塞特公爵，亨利八世公开承认的非婚生子。", "portraits/fitzroy.jpg", "Henry_FitzRoy,_Duke_of_Richmond_and_Somerset", "Lucas Horenbout - Henry Fitzroy, Duke of Richmond and Somerset (1519-36) - Google Art Project.jpg"],
  ["baby", "亨利·都铎", "Henry, Duke of Cornwall", "1511 年元旦出生的康沃尔公爵，未满两个月便夭折。", "portraits/lord.svg", "Henry,_Duke_of_Cornwall", ""],
  ["beaufort", "玛格丽特·博福特", "Margaret Beaufort", "里士满伯爵夫人，支持儿子亨利七世争取王位。", "portraits/beaufort.jpg", "Lady_Margaret_Beaufort", "Lady Margaret Beaufort from NPG.jpg"],
  ["richmond", "埃德蒙·都铎", "Edmund Tudor", "第一代里士满伯爵，亨利七世的父亲。", "portraits/lord.svg", "Edmund_Tudor,_1st_Earl_of_Richmond", ""],
  ["jasper", "贾斯珀·都铎", "Jasper Tudor", "贝德福德公爵，保护侄子亨利七世并支持他争夺王位。", "portraits/lord.svg", "Jasper_Tudor", ""],
  ["owen", "欧文·都铎", "Owen Tudor", "威尔士贵族，都铎王室的先祖。", "portraits/lord.svg", "Owen_Tudor", ""],
  ["valois", "瓦卢瓦的凯瑟琳", "Catherine of Valois", "亨利五世的遗孀，亨利七世的祖母。", "portraits/valois.jpg", "Catherine_of_Valois", "Catherine de Valois (1401-1437).jpg"],
  ["e4", "爱德华四世", "Edward IV", "约克王朝国王，亨利八世的外祖父。", "portraits/e4.jpg", "Edward_IV", "Edward4.jpg"],
  ["woodville", "伊丽莎白·伍德维尔", "Elizabeth Woodville", "爱德华四世的王后。", "portraits/woodville.jpg", "Elizabeth_Woodville", "Elizabeth-woodville.jpg"],
  ["isabella", "伊莎贝拉一世", "Isabella I of Castile", "卡斯蒂利亚女王，阿拉贡的凯瑟琳的母亲。", "portraits/isabella.jpg", "Isabella_I_of_Castile", "IsabellaofCastile03.jpg"],
  ["ferdinand", "斐迪南二世", "Ferdinand II of Aragon", "阿拉贡国王，阿拉贡的凯瑟琳的父亲。", "portraits/ferdinand.jpg", "Ferdinand_II_of_Aragon", "Fernando II de Aragón (Museo del Prado).jpg"],
  ["joanna", "胡安娜一世", "Joanna of Castile", "卡斯蒂利亚女王，查理五世的母亲。", "portraits/joanna.jpg", "Joanna_of_Castile", "Joanna of Castile.jpg"],
  ["charles", "查理五世", "Charles V", "神圣罗马帝国皇帝，阿拉贡的凯瑟琳的外甥。", "portraits/charles.jpg", "Charles_V,_Holy_Roman_Emperor", "Charles V, Holy Roman Emperor.jpg"],
  ["philip", "腓力二世", "Philip II of Spain", "西班牙国王，玛丽一世的丈夫。", "portraits/philip.jpg", "Philip_II_of_Spain", "Philip II of King Spain portrait.jpg"],
  ["boleyn", "托马斯·博林", "Thomas Boleyn", "威尔特郡伯爵，曾在欧洲各国担任外交使节。画像为推定。", "portraits/boleyn.jpg", "Thomas_Boleyn,_1st_Earl_of_Wiltshire", "ThomasBoleyn1.jpg"],
  ["elhow", "伊丽莎白·霍华德", "Elizabeth Howard", "威尔特郡伯爵夫人，安妮·博林的母亲。", "portraits/lady.svg", "Elizabeth_Boleyn,_Countess_of_Wiltshire", ""],
  ["mb", "玛丽·博林", "Mary Boleyn", "安妮·博林的姐妹。画像为传统认定。", "portraits/mb.jpg", "Mary_Boleyn", "Mary Boleyn.jpg"],
  ["george", "乔治·博林", "George Boleyn", "罗奇福德子爵，安妮·博林的兄弟。肖像身份尚未确定。", "portraits/george.jpg", "George_Boleyn,_Viscount_Rochford", "Unknown man, Possibly George Boleyn, 2nd Viscount Rochford.jpg"],
  ["rochford", "简·博林", "Jane Boleyn", "罗奇福德夫人，曾在凯瑟琳·霍华德身边任职。", "portraits/lady.svg", "Jane_Boleyn,_Viscountess_Rochford", ""],
  ["norfolk", "托马斯·霍华德", "Thomas Howard", "第三代诺福克公爵，两位王后的亲属。", "portraits/norfolk.jpg", "Thomas_Howard,_3rd_Duke_of_Norfolk", "Holbein, Hans - Thomas Howard, 3rd Duke of Norfolk.jpg"],
  ["eh", "埃德蒙·霍华德", "Edmund Howard", "凯瑟琳·霍华德的父亲。", "portraits/lord.svg", "Edmund_Howard", ""],
  ["joyce", "乔伊丝·卡尔佩珀", "Joyce Culpeper", "凯瑟琳·霍华德的母亲。", "portraits/lady.svg", "Joyce_Culpeper", ""],
  ["agnes", "阿格尼丝·蒂尔尼", "Agnes Tilney", "诺福克公爵遗孀，凯瑟琳·霍华德曾在她的家中长大。", "portraits/lady.svg", "Agnes_Howard,_Duchess_of_Norfolk", ""],
  ["culpeper", "托马斯·卡尔佩珀", "Thomas Culpeper", "亨利八世的近侍，因与凯瑟琳·霍华德私下会面而获罪。", "portraits/lord.svg", "Thomas_Culpeper", ""],
  ["dereham", "弗朗西斯·德勒姆", "Francis Dereham", "凯瑟琳·霍华德的旧识，后进入她的侍从班底。", "portraits/lord.svg", "Francis_Dereham", ""],
  ["edsey", "爱德华·西摩", "Edward Seymour", "第一代萨默塞特公爵，爱德华六世年幼时的护国公。", "portraits/edsey.jpg", "Edward_Seymour,_1st_Duke_of_Somerset", "Portrait of Edward Seymour, 1st Duke of Somerset (by Follower of François Clouet).jpg"],
  ["tomsey", "托马斯·西摩", "Thomas Seymour", "苏德利的西摩男爵，海军大臣。", "portraits/tomsey.jpg", "Thomas_Seymour,_1st_Baron_Seymour_of_Sudeley", "Thomas Seymour, Baron Seymour of Sudeley.jpg"],
  ["johnsey", "约翰·西摩", "John Seymour", "威尔特郡的骑士，简·西摩的父亲。", "portraits/lord.svg", "John_Seymour_(1474–1536)", ""],
  ["margery", "玛格丽·温特沃思", "Margery Wentworth", "简·西摩的母亲。", "portraits/lady.svg", "Margery_Wentworth", ""],
  ["john", "约翰三世", "John III of Cleves", "克莱夫斯公爵，克莱夫斯的安妮的父亲。", "portraits/lord.svg", "John_III,_Duke_of_Cleves", ""],
  ["maria", "于利希的玛丽亚", "Maria of Jülich-Berg", "于利希与贝格的继承人，克莱夫斯的安妮的母亲。", "portraits/lady.svg", "Maria_of_Jülich-Berg", ""],
  ["william", "威廉五世", "William of Cleves", "克莱夫斯的安妮的弟弟，继承了家族的领地。", "portraits/william.jpg", "William,_Duke_of_Jülich-Cleves-Berg", "Wilhelm V von Jülich-Kleve.jpg"],
  ["willparr", "威廉·帕尔", "William Parr", "北安普敦侯爵，凯瑟琳·帕尔的弟弟。", "portraits/willparr.jpg", "William_Parr,_1st_Marquess_of_Northampton", "1stMarquessOfNorthampton.jpg"],
  ["anneparr", "安妮·帕尔", "Anne Parr", "彭布罗克伯爵夫人，凯瑟琳·帕尔的妹妹。", "portraits/lady.svg", "Anne_Parr,_Countess_of_Pembroke", ""],
  ["maud", "莫德·格林", "Maud Green", "凯瑟琳·帕尔的母亲，曾在阿拉贡的凯瑟琳身边任职。", "portraits/lady.svg", "Maud_Green", ""],
  ["tparr", "托马斯·帕尔", "Thomas Parr", "肯德尔的骑士，凯瑟琳·帕尔的父亲。", "portraits/lord.svg", "Thomas_Parr_(died_1517)", ""],
  ["burgh", "爱德华·伯格", "Edward Burgh", "凯瑟琳·帕尔的第一任丈夫。", "portraits/lord.svg", "Edward_Burgh_(died_1533)", ""],
  ["latimer", "约翰·内维尔", "John Neville", "第三代拉蒂默男爵，凯瑟琳·帕尔的第二任丈夫。", "portraits/lord.svg", "John_Neville,_3rd_Baron_Latimer", ""],
  ["marysey", "玛丽·西摩", "Mary Seymour", "凯瑟琳·帕尔与托马斯·西摩的女儿，1548 年生于苏德利城堡。", "portraits/lady.svg", "Mary_Seymour_(born_1548)", ""],
  ["wolsey", "托马斯·沃尔西", "Thomas Wolsey", "枢机主教，曾任亨利八世的大法官。", "portraits/wolsey.jpg", "Thomas_Wolsey", "Cardinal Thomas Wolsey.jpg"],
  ["cromwell", "托马斯·克伦威尔", "Thomas Cromwell", "亨利八世的重臣，推动英格兰宗教改革及克莱夫斯婚盟。", "portraits/cromwell.jpg", "Thomas_Cromwell", "Cromwell,Thomas(1EEssex).jpg"],
  ["cranmer", "托马斯·克兰默", "Thomas Cranmer", "坎特伯雷大主教，1533 年宣布亨利八世与第一任王后的婚姻无效。", "portraits/cranmer.jpg", "Thomas_Cranmer", "Thomas Cranmer.jpg"],
  ["more", "托马斯·莫尔", "Thomas More", "作家与大法官，著有《乌托邦》。", "portraits/more.jpg", "Thomas_More", "Sir Thomas More, by Hans Holbein the Younger.jpg"],
  ["holbein", "小汉斯·霍尔拜因", "Hans Holbein the Younger", "宫廷画家，曾为亨利八世和克莱夫斯的安妮画像。", "portraits/holbein.jpg", "Hans_Holbein_the_Younger", "Hans Holbein the Younger, self-portrait.jpg"],
  ["wyatt", "托马斯·怀亚特", "Thomas Wyatt", "都铎宫廷诗人、外交官。", "portraits/wyatt.jpg", "Thomas_Wyatt_(poet)", "Sir Thomas Wyatt (1) by Hans Holbein the Younger.jpg"],
  ["dudley", "约翰·达德利", "John Dudley", "诺森伯兰公爵，支持简·格雷继承王位。", "portraits/dudley.jpg", "John_Dudley,_1st_Duke_of_Northumberland", "John Dudley.jpg"],
  ["guildford", "吉尔福德·达德利", "Guildford Dudley", "简·格雷的丈夫。肖像为后世想象。", "portraits/guildford.jpg", "Lord_Guildford_Dudley", "Guildford Dudley.jpg"],
  ["robert", "罗伯特·达德利", "Robert Dudley", "莱斯特伯爵，伊丽莎白一世的亲近廷臣。", "portraits/robert.jpg", "Robert_Dudley,_1st_Earl_of_Leicester", "Robert Dudley, 1st Earl of Leicester.jpg"],
  ["cecil", "威廉·塞西尔", "William Cecil", "伯利男爵，伊丽莎白一世的首席顾问。", "portraits/cecil.jpg", "William_Cecil,_1st_Baron_Burghley", "William Cecil, 1st Baron Burghley from NPG (1).jpg"],
  ["walsingham", "弗朗西斯·沃尔辛厄姆", "Francis Walsingham", "伊丽莎白一世的国务大臣，负责情报事务。", "portraits/walsingham.jpg", "Francis_Walsingham", "Sir Francis Walsingham by John De Critz the Elder.jpg"],
  ["essex", "罗伯特·德弗罗", "Robert Devereux", "第二代埃塞克斯伯爵，伊丽莎白一世的廷臣。", "portraits/essex.jpg", "Robert_Devereux,_2nd_Earl_of_Essex", "Robert Devereux, 2nd Earl of Essex (1).jpg"],
  ["raleigh", "沃尔特·雷利", "Walter Raleigh", "伊丽莎白时代的廷臣、诗人与探险家。", "portraits/raleigh.jpg", "Walter_Raleigh", "WalterRaleigh.jpg"],
  ["drake", "弗朗西斯·德雷克", "Francis Drake", "英格兰航海家，参与抵御西班牙无敌舰队。", "portraits/drake.jpg", "Francis_Drake", "1583 portrait of Sir Francis Drake.jpg"],
  ["louis", "路易十二世", "Louis XII", "法国国王，玛丽·都铎的第一任丈夫。", "portraits/louis.jpg", "Louis_XII", "Louis XII portrait.jpg"],
  ["brandon", "查尔斯·布兰登", "Charles Brandon", "萨福克公爵，亨利八世的好友与妹夫。", "portraits/brandon.jpg", "Charles_Brandon,_1st_Duke_of_Suffolk", "Charles Brandon, 1st Duke of Suffolk from NPG.jpg"],
  ["frances", "弗朗西丝·布兰登", "Frances Brandon", "萨福克公爵夫人，简·格雷的母亲。", "portraits/frances.jpg", "Frances_Brandon", "Lady Frances Brandon.jpg"],
  ["hgrey", "亨利·格雷", "Henry Grey", "萨福克公爵，简·格雷的父亲。", "portraits/hgrey.jpg", "Henry_Grey,_1st_Duke_of_Suffolk", "Henry Grey, Duke of Suffolk, by Johannes Corvus.jpg"],
  ["kgrey", "凯瑟琳·格雷", "Katherine Grey", "简·格雷的妹妹，曾被视为潜在的王位继承人。", "portraits/kgrey.jpg", "Lady_Katherine_Grey", "CGrey.jpg"],
  ["mgrey", "玛丽·格雷", "Mary Grey", "格雷三姐妹中最年幼的一位。", "portraits/lady.svg", "Lady_Mary_Grey", ""],
  ["james4", "詹姆斯四世", "James IV of Scotland", "苏格兰国王，玛格丽特·都铎的第一任丈夫。", "portraits/james4.jpg", "James_IV_of_Scotland", "Portrait of James IV, King of Scots.jpg"],
  ["james5", "詹姆斯五世", "James V of Scotland", "苏格兰国王，亨利八世的外甥。", "portraits/james5.jpg", "James_V", "JamesV.jpg"],
  ["guise", "吉斯的玛丽", "Mary of Guise", "苏格兰王后，女儿年幼时担任摄政。", "portraits/guise.jpg", "Mary_of_Guise", "Maryofguise1.jpg"],
  ["scots", "苏格兰女王玛丽", "Mary, Queen of Scots", "苏格兰女王，亨利七世的曾外孙女。她的儿子先后继承苏格兰和英格兰王位。", "portraits/scots.jpg", "Mary,_Queen_of_Scots", "Mary Queen of Scots portrait.jpg"],
  ["douglas", "玛格丽特·道格拉斯", "Margaret Douglas", "伦诺克斯伯爵夫人，玛格丽特·都铎的女儿。", "portraits/douglas.jpg", "Margaret_Douglas", "Margaret Douglas, Countess of Lennox 2.jpg"],
  ["darnley", "达恩利勋爵", "Henry Stuart, Lord Darnley", "苏格兰女王玛丽的第二任丈夫。", "portraits/darnley.jpg", "Henry_Stuart,_Lord_Darnley", "Henry Stuart, Lord Darnley.jpg"],
  ["arbella", "阿贝拉·斯图亚特", "Arbella Stuart", "玛格丽特·道格拉斯的孙女，曾被视为伊丽莎白一世可能的继承人。", "portraits/arbella.jpg", "Arbella_Stuart", "Arbella-Stuart.jpg"],
  ["james", "詹姆斯一世", "James VI and I", "苏格兰的詹姆斯六世，1603 年继承英格兰王位，开启英格兰的斯图亚特王朝。", "portraits/james.jpg", "James_VI_and_I", "James VI and I - Portrait.jpg"]
];

// Each link reads from the selected person's point of view, in both directions.
const courtLinks = [];
function relate(type, a, b, fromA, fromB = fromA) {
  courtLinks.push({type, a, b, fromA, fromB});
}
const wives = ['aragon','anne','jane','cleves','howard','parr'];
wives.forEach((id,i) => relate('婚姻','h8',id,'第'+'一二三四五六'[i]+'任王后','丈夫'));
function family(father, mother, sons = [], daughters = []) {
  if (father && mother) relate('婚姻',father,mother,'妻子','丈夫');
  const kids = [...sons, ...daughters];
  kids.forEach((id,i) => {
    const child = sons.includes(id) ? '儿子' : '女儿';
    if (father) relate('亲属',father,id,child,'父亲');
    if (mother) relate('亲属',mother,id,child,'母亲');
    for (const other of kids.slice(i+1)) {
      relate('亲属',id,other,sons.includes(other)?'兄弟':'姐妹',sons.includes(id)?'兄弟':'姐妹');
    }
  });
}
family('h7','york',['arthur','h8'],['margaret','tudor']);
family('e4','woodville',[],['york']);
family('richmond','beaufort',['h7']);
family('owen','valois',['richmond','jasper']);
family('ferdinand','isabella',[],['aragon','joanna']);
family('boleyn','elhow',['george'],['anne','mb']);
family('johnsey','margery',['edsey','tomsey'],['jane']);
family('john','maria',['william'],['cleves']);
family('eh','joyce',[],['howard']);
family('tparr','maud',['willparr'],['parr','anneparr']);
family('tomsey','parr',[],['marysey']);
family('brandon','tudor',[],['frances']);
family('hgrey','frances',[],['grey','kgrey','mgrey']);
family('dudley',null,['guildford','robert']);
family('james4','margaret',['james5']);
family('james5','guise',[],['scots']);
family('darnley','scots',['james']);
family('philip','mary');
family('louis','tudor');
family('guildford','grey');
family('george','rochford');
family('arthur','aragon');
family('burgh','parr');
family('latimer','parr');
for (const [type,rows] of Object.entries({
  亲属: [
    ['h8','mary','女儿','父亲'],['aragon','mary','女儿','母亲'],
    ['h8','baby','儿子','父亲'],['aragon','baby','儿子','母亲'],
    ['h8','liz','女儿','父亲'],['anne','liz','女儿','母亲'],
    ['h8','ed','儿子','父亲'],['jane','ed','儿子','母亲'],
    ['h8','fitzroy','非婚生子','父亲'],['mary','liz','异母妹妹','异母姐姐'],
    ['mary','ed','异母弟弟','异母姐姐'],['liz','ed','异母弟弟','异母姐姐'],
    ['parr','liz','继女','继母'],['parr','mary','继女','继母'],['parr','ed','继子','继母'],
    ['anne','howard','表姐妹'],['jane','howard','远房表姐妹'],
    ['norfolk','anne','外甥女','舅父'],['norfolk','howard','侄女','伯父'],
    ['norfolk','elhow','姐妹','兄弟'],['norfolk','eh','弟弟','哥哥'],['eh','elhow','姐妹','兄弟'],
    ['howard','agnes','继祖母','继孙女'],['jasper','h7','侄子','叔父'],
    ['edsey','ed','外甥','舅父'],['tomsey','ed','外甥','舅父'],
    ['joanna','charles','儿子','母亲'],['aragon','charles','外甥','姨母'],
    ['charles','philip','儿子','父亲'],['tudor','grey','外孙女','外祖母'],
    ['margaret','douglas','女儿','母亲'],['douglas','darnley','儿子','母亲'],
    ['douglas','arbella','孙女','祖母'],['darnley','arbella','侄女','伯父'],
    ['liz','scots','表亲'],['margaret','scots','孙女','祖母']
  ],
  宫廷: [
    ['aragon','anne','侍女','曾侍奉的王后'],['aragon','jane','侍女','曾侍奉的王后'],
    ['anne','jane','侍女','曾侍奉的王后'],['cleves','howard','侍女','曾侍奉的王后'],
    ['howard','rochford','侍女','曾侍奉的王后'],['howard','dereham','秘书','曾侍奉的王后'],
    ['howard','culpeper','私下会面'],['h8','culpeper','近侍','国王'],
    ['parr','anneparr','侍女','曾侍奉的王后'],['aragon','maud','侍女','曾侍奉的王后'],
    ['h8','wolsey','大法官','国王'],['h8','more','大法官','国王'],
    ['h8','cromwell','首席大臣','国王'],['wolsey','cromwell','曾任其下属','曾任其上司'],
    ['h8','cranmer','坎特伯雷大主教','国王'],['aragon','cranmer','宣告婚姻无效','审理其婚姻'],
    ['cleves','cromwell','促成婚盟','为其促成婚盟'],['cleves','holbein','为她画像','画像对象'],
    ['h8','holbein','宫廷画家','画像对象'],['h8','brandon','好友与廷臣','国王'],
    ['h8','wyatt','外交官与诗人','国王'],['ed','edsey','护国公','国王'],
    ['ed','tomsey','海军大臣','国王'],['ed','dudley','重臣','国王'],
    ['grey','dudley','拥立者','拥立对象'],['liz','cecil','首席顾问','女王'],
    ['liz','walsingham','国务大臣','女王'],['liz','robert','宠臣','女王'],
    ['liz','essex','宠臣','女王'],['liz','raleigh','廷臣','女王'],
    ['liz','drake','海军将领','女王'],['liz','scots','下令处决她','签署处决令'],
    ['liz','philip','英西交战'],['scots','guise','摄政','女王']
  ],
  继位: [
    ['h7','h8','1509 年继位','前任君主'],['h8','ed','1547 年继位','前任君主'],
    ['ed','grey','指定继承人','指定她继位'],['ed','mary','1553 年继位','前任君主'],
    ['mary','grey','王位之争'],['mary','liz','1558 年继位','前任君主'],
    ['liz','james','1603 年继位','前任君主'],['james4','james5','1513 年继位','前任君主'],
    ['james5','scots','1542 年继位','前任君主'],['scots','james','1567 年继位','前任君主']
  ]
})) rows.forEach(row => relate(type,...row));
