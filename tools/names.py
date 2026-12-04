# -*- coding: utf-8 -*-
# 人名中英對照（福音派教會通用譯名）。ALIAS：統一寫法；NAMES：(中文寫法們, 英文)。
import re
ALIAS=[('雅他那修','亞他那修'),('阿他那修','亞他那修'),('阿利烏','亞流'),('格理翰','葛理翰'),('葛培理','葛理翰'),('戴克理先','戴克里先'),('懷特腓','懷特菲爾德'),
 ('莫妮卡','摩尼加'),('大巴西流','巴西流'),('克理威廉','威廉·克理'),('查理·司布真','查爾斯·司布真'),('查理·芬尼','查爾斯·芬尼'),
 ('約翰·司托德','約翰·斯托得'),('司托德','斯托得'),('菲利普·施本納','菲利普·雅各·施本爾'),('托馬斯·阿奎那','多瑪斯·阿奎那'),('揚·胡斯','約翰·胡斯'),
 ('喬治·懷特','喬治·懷特')]
N=[(['馬丁·路德','路德'],'Martin Luther'),(['約翰·加爾文','加爾文'],'John Calvin'),(['烏利希·慈運理','慈運理'],'Huldrych Zwingli'),
(['查理·衛斯理'],'Charles Wesley'),(['約翰·衛斯理','衛斯理'],'John Wesley'),(['蘇珊娜'],'Susanna Wesley'),
(['喬治·懷特菲爾德','懷特菲爾德'],'George Whitefield'),(['愛德華滋'],'Jonathan Edwards'),(['威廉·克理'],'William Carey'),(['戴德生'],'Hudson Taylor'),
(['約翰·牛頓','牛頓'],'John Newton'),(['威廉·威伯福斯','威伯福斯'],'William Wilberforce'),(['查爾斯·芬尼','芬尼'],'Charles Finney'),
(['查爾斯·司布真','司布真'],'Charles Spurgeon'),(['慕迪'],'Dwight L. Moody'),(['施特勞斯'],'David Friedrich Strauss'),(['威爾豪森'],'Julius Wellhausen'),
(['達爾文'],'Charles Darwin'),(['查爾斯·帕漢','帕漢'],'Charles Parham'),(['威廉·西摩','西摩'],'William J. Seymour'),(['丹尼斯·班尼特'],'Dennis Bennett'),
(['約翰·斯科普斯','斯科普斯'],'John T. Scopes'),(['布萊恩'],'William Jennings Bryan'),(['葛理翰'],'Billy Graham'),(['哈羅德·奧肯加'],'Harold Ockenga'),
(['卡爾·亨利'],'Carl F. H. Henry'),(['迪特里希·潘霍華','潘霍華'],'Dietrich Bonhoeffer'),(['巴特'],'Karl Barth'),(['約翰·斯托得'],'John Stott'),
(['約翰·穆德'],'John R. Mott'),(['西門·金邦古','金邦古'],'Simon Kimbangu'),(['羅伯特·馬禮遜','馬禮遜'],'Robert Morrison'),(['利瑪竇'],'Matteo Ricci'),
(['阿羅本'],'Alopen'),(['伯駕','彼得·帕克'],'Peter Parker'),(['狄考文'],'Calvin Mateer'),(['洪秀全'],'Hong Xiuquan'),(['宋尚節'],'John Sung'),
(['王明道'],'Wang Mingdao'),(['倪柝聲'],'Watchman Nee'),(['俞國楨'],'Yu Guozhen'),(['馬雅各'],'James L. Maxwell'),(['馬偕'],'George L. Mackay'),
(['巴克禮'],'Thomas Barclay'),(['弗雷德里克·道格拉斯','道格拉斯'],'Frederick Douglass'),(['奧勞達·艾奎亞諾'],'Olaudah Equiano'),
(['依納爵·羅耀拉'],'Ignatius of Loyola'),(['墨蘭頓'],'Philip Melanchthon'),(['菲利普·雅各·施本爾','施本爾'],'Philipp Jakob Spener'),
(['弗蘭克'],'August Hermann Francke'),(['親岑多夫'],'Nikolaus Zinzendorf'),(['特策爾'],'Johann Tetzel'),(['法雷爾'],'Guillaume Farel'),
(['賽爾維特'],'Michael Servetus'),(['諾克斯'],'John Knox'),(['布勞洛克'],'Georg Blaurock'),(['格雷貝爾'],'Conrad Grebel'),
(['菲利克斯·曼茨','曼茨'],'Felix Manz'),(['門諾·西門斯'],'Menno Simons'),(['威廉·丁道爾','丁道爾'],'William Tyndale'),
(['亨利八世'],'Henry VIII'),(['愛德華六世'],'Edward VI'),(['瑪麗一世'],'Mary I'),(['伊麗莎白一世'],'Elizabeth I'),(['雅各一世'],'James I'),
(['約翰·班揚','班揚'],'John Bunyan'),(['約翰·歐文'],'John Owen'),(['理查·巴克斯特'],'Richard Baxter'),(['瓦勒度'],'Peter Waldo'),
(['約翰·威克理夫','威克理夫'],'John Wycliffe'),(['約翰·胡斯','胡斯'],'Jan Hus'),(['安瑟倫'],'Anselm of Canterbury'),(['阿伯拉德'],'Peter Abelard'),
(['多瑪斯·阿奎那','阿奎那'],'Thomas Aquinas'),(['克萊沃的伯納','伯納'],'Bernard of Clairvaux'),(['賓根的希爾德加德','希爾德加德'],'Hildegard of Bingen'),
(['艾克哈特'],'Meister Eckhart'),(['托馬斯·肯皮斯'],'Thomas à Kempis'),(['亞西西的方濟','方濟'],'Francis of Assisi'),(['格列高利七世'],'Pope Gregory VII'),
(['亨利四世'],'Henry IV'),(['英諾森三世'],'Pope Innocent III'),(['烏爾班二世'],'Pope Urban II'),(['洪伯特'],'Cardinal Humbert'),
(['君士坦丁'],'Constantine'),(['李錫尼'],'Licinius'),(['狄奧多西'],'Theodosius'),(['戴克里先'],'Diocletian'),(['哈德良'],'Hadrian'),(['尼祿'],'Nero'),(['德修'],'Decius'),
(['塔西佗'],'Tacitus'),(['普林尼'],'Pliny the Younger'),(['圖拉真'],'Trajan'),(['革利免'],'Clement of Rome'),(['伊格那丟'],'Ignatius of Antioch'),
(['坡旅甲'],'Polycarp'),(['游斯丁'],'Justin Martyr'),(['愛任紐'],'Irenaeus'),(['馬吉安'],'Marcion'),(['德爾圖良'],'Tertullian'),(['優西比烏'],'Eusebius'),
(['布蘭蒂娜'],'Blandina'),(['帕佩圖亞'],'Perpetua'),(['亞流'],'Arius'),(['亞他那修'],'Athanasius'),(['奧古斯丁'],'Augustine'),(['摩尼加'],'Monica'),
(['安波羅修'],'Ambrose'),(['裴拉糾'],'Pelagius'),(['安東尼'],'Antony'),(['帕科繆'],'Pachomius'),(['本篤'],'Benedict of Nursia'),
(['辛克萊提卡'],'Syncletica'),(['巴西流'],'Basil of Caesarea'),(['尼撒的貴格利'],'Gregory of Nyssa'),(['拿先斯的貴格利'],'Gregory of Nazianzus'),
(['色路拉里烏斯'],'Michael Cerularius')]
# 只加在人物卡名（聖經人物，正文不加）
CARD_ONLY={'彼得':'Peter','保羅':'Paul','司提反':'Stephen','巴拿巴':'Barnabas'}
EN={}
for al,en in N:
    for a in al: EN[a]=en
_alts=sorted(EN,key=len,reverse=True)
RX=re.compile('('+'|'.join(map(re.escape,_alts))+')(?![宗派會主義堡教修])(?!（[A-Za-z])')
def fix_aliases(s):
    for a,b in ALIAS: s=s.replace(a,b)
    return s
def add_en(s,seen):
    def f(m):
        n=m.group(1);e=EN[n]
        if e in seen: return n
        seen.add(e);return n+'（'+e+'）'
    return RX.sub(f,s)
