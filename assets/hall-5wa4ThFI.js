var mt=a=>{throw TypeError(a)};var Qt=(a,t,e)=>t.has(a)||mt("Cannot "+e);var G=(a,t,e)=>t.has(a)?mt("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(a):t.set(a,e);var _=(a,t,e)=>(Qt(a,t,"access private method"),e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{S as Et,B,M as y,a as et,P as lt,b as h,c as P,G as H,C as M,d as k,T as ct,e as Kt,f as V,g as Pt,h as Ct,i as dt,R as gt,j as Z,H as Zt,A as qt,D as bt,k as $t,l as Jt,m as X,n as te,I as ee,o as N,V as p,p as At,q as at,r as R,s as se,O as ie,F as _t,U as st,t as u,W as J,u as tt,N as oe,v as Rt,w as ae,x as ne,y as re,L as le,z as he,E as ce,J as Dt,K as de,Q as ue,X as pe,Y as z,Z as U,_ as yt,$ as vt,a0 as fe,a1 as me,a2 as ge,a3 as be,a4 as _e,a5 as ye,a6 as ve}from"./three-B9GuDmSt.js";class we extends Et{constructor(){super();const t=new B;t.deleteAttribute("uv");const e=new y({side:et}),s=new y,o=new lt(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const i=new h(t,e);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const n=new h(t,s);n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),this.add(n);const r=new h(t,s);r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),this.add(r);const l=new h(t,s);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const m=new h(t,s);m.position.set(-2.017,.018,6.124),m.rotation.set(0,.333,0),m.scale.set(2.002,4.566,2.064),this.add(m);const f=new h(t,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);const d=new h(t,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const v=new h(t,O(50));v.position.set(-16.116,14.37,8.208),v.scale.set(.1,2.428,2.739),this.add(v);const b=new h(t,O(50));b.position.set(-16.109,18.021,-8.207),b.scale.set(.1,2.425,2.751),this.add(b);const E=new h(t,O(17));E.position.set(14.904,12.198,-1.832),E.scale.set(.15,4.265,6.331),this.add(E);const T=new h(t,O(43));T.position.set(-.462,8.89,14.52),T.scale.set(4.38,5.441,.088),this.add(T);const w=new h(t,O(20));w.position.set(3.235,11.486,-12.541),w.scale.set(2.5,2,.1),this.add(w);const C=new h(t,O(100));C.position.set(0,20,0),C.scale.set(1,.1,1),this.add(C)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function O(a){const t=new P;return t.color.setScalar(a),t}const nt=[{id:"folk-song",index:"壹",title:"民歌",subtitle:"FOLK SONG",accent:"#c9a227",brief:"劳动与生活里长出来的歌，是民族音乐最底层的语言。",points:["三大体裁：号子（劳动协作）、山歌（山野抒情）、小调（城镇传唱）","号子一领众和，节奏跟着劳动强度走，如《川江船夫号子》","山歌在山野自由延长，北有信天游、花儿，南有《小河淌水》","小调结构规整、一曲多用，如《茉莉花》《绣荷包》","民歌是戏曲、说唱、器乐共同的旋律母语"],sections:[{h:"号子 · 劳动的节拍",t:"直接服务于体力劳动，一领众和：领句短促、和句齐整，节奏与用力点严丝合缝。按工种分船工号子、搬运号子、工程号子、农事号子、林区号子，劳动强度越大，号子越紧凑。"},{h:"山歌 · 山野的自由延长",t:"在田间山野为抒情而唱，节奏自由、高音区明亮，常带自由延长、甩腔与叫喊。北方有信天游、爬山调、花儿，南方有田歌、船歌，以及《小河淌水》这类抒情山歌。"},{h:"小调 · 城镇的定型曲调",t:"流传于城镇集市，结构规整、旋律细腻，可分吟唱调、谣调、时调。《茉莉花》《孟姜女》《绣荷包》都是跨省流传的时调，常被戏曲、说唱和创作歌曲借用。"}],works:[{name:"《川江船夫号子》",note:"四川 · 船工号子"},{name:"《走西口》",note:"陕北 · 山歌"},{name:"《小河淌水》",note:"云南 · 山歌"},{name:"《茉莉花》",note:"江苏 · 时调"}],exam:["号子、山歌、小调在演唱场合与节奏上的差别","信天游、花儿、山曲分别归入哪类山歌","《茉莉花》《孟姜女》同宗曲调的流变"],script:"第一单元，民歌。民歌是劳动人民在生活与劳动中集体创作、口耳相传的歌曲，它是一切民族音乐的底层语言。按演唱场合和功用，民歌分三大体裁：号子直接服务体力劳动，一领众和，节奏跟着用力点走，《川江船夫号子》里能听见水势和脚步；山歌产生在山野田间，节奏自由、音区高亢，用来抒情，北方的信天游、花儿，南方的《小河淌水》都是代表；小调流行于城镇，结构规整、曲调细腻，常一曲多用，《茉莉花》《绣荷包》被各地反复传唱。理解民歌，关键是抓住“场合决定形态”这条线索：歌在哪里唱，就长成什么样子。",link:{label:"资料库 · 传统音乐 367 项",href:"./library.html?cat=%E4%BC%A0%E7%BB%9F%E9%9F%B3%E4%B9%90"}},{id:"dance-music",index:"贰",title:"民间歌舞音乐",subtitle:"FOLK DANCE MUSIC",accent:"#7c6cf0",brief:"歌、舞、乐三位一体，锣鼓一响，广场就成了舞台。",points:["歌、舞、乐三位一体，锣鼓与丝竹同台","汉族四大类：秧歌、花灯、花鼓、采茶","秧歌分地秧歌与高跷，演出有大场、小场、过街","云南花灯《十大姐》旋律出自民歌《小河淌水》","少数民族歌舞多与礼仪、祭祀、节庆绑定"],sections:[{h:"秧歌 · 北方的广场歌舞",t:"流行于北方汉族地区，元宵节在广场表演，集歌、舞、戏于一体，陕甘宁一带称“社火”。表演分地秧歌与高跷；演出有大场（集体走队形）、小场（二三人演歌舞小戏）、过街（行进中的步法与队形）。东北秧歌风趣泼辣，胶州秧歌委婉细腻，陕北秧歌红火开阔。"},{h:"花灯 · 花鼓 · 采茶",t:"西南的花灯（云南、贵州、四川、湖南）结构短小、曲调流畅，用胡琴、月琴、三弦、笛子加锣鼓伴奏，云南花灯《十大姐》的旋律就取自民歌《小河淌水》。湖南、湖北、安徽的花鼓与采茶，多在歌舞基础上发展成地方小戏，是“歌舞走向戏曲”的活标本。"},{h:"少数民族歌舞",t:"维吾尔族赛乃姆、藏族锅庄与弦子、蒙古族安代、苗族芦笙舞、傣族孔雀舞，歌、舞、乐往往不可分割，并与礼仪、祭祀、婚俗、节庆绑定，功能性强于观赏性。"}],works:[{name:"《十大姐》",note:"云南花灯"},{name:"《放风筝》",note:"东北秧歌常用小调"},{name:"赛乃姆",note:"维吾尔族歌舞"},{name:"锅庄",note:"藏族歌舞"}],exam:["秧歌的大场、小场、过街各承担什么功能","云南花灯与民歌小调的取材关系","汉族歌舞与少数民族歌舞在功能上的差异"],script:"第二单元，民间歌舞音乐。它是音乐与表演结合的艺术，歌、舞、乐三位一体：唱的负责叙事抒情，舞的负责身形队形，锣鼓丝竹负责节奏和气氛。汉族歌舞主要有秧歌、花灯、花鼓、采茶四类。秧歌在北方，元宵节广场上表演，分地秧歌和高跷，演出有大场走队形、小场演小戏、过街走步法，音乐来自小调加锣鼓唢呐。花灯在西南，结构短小、曲调流畅，《十大姐》的旋律就出自《小河淌水》。花鼓、采茶多在南方，后来发展成地方小戏，是歌舞走向戏曲的中间形态。少数民族歌舞如赛乃姆、锅庄、安代、芦笙舞，多与礼仪祭祀节庆绑定。",link:{label:"资料库 · 传统舞蹈 335 项",href:"./library.html?cat=%E4%BC%A0%E7%BB%9F%E8%88%9E%E8%B9%88"}},{id:"opera-music",index:"叁",title:"戏曲音乐",subtitle:"XIQU · CHINESE OPERA",accent:"#a8302a",brief:"曲牌体与板腔体两条大河，撑起了三百多个剧种。",points:["集民歌、歌舞、说唱、器乐之大成，唱念做打俱全","源流：角抵戏—歌舞戏—参军戏—宋杂剧—南戏—元杂剧—明清传奇","明代四大声腔：弋阳、余姚、海盐、昆山；清代：高腔、昆腔、梆子、皮黄","音乐体制两路：曲牌体（昆曲）与板腔体（京剧、豫剧、秦腔）","场面分文场武场，鼓师司鼓指挥全剧，行当分生旦净丑"],sections:[{h:"四大声腔系统",t:"高腔出自弋阳腔，帮、打、唱三者构成，一人唱众人和，只以锣鼓击节、不用管弦；昆腔经魏良辅改革成“水磨调”，曲牌联套、以笛主奏；梆子腔以枣木梆击节，板腔体，秦腔、豫剧、晋剧属此；皮黄腔是西皮二黄的合称，胡琴主奏，京剧、汉剧、徽剧、粤剧都归这一系。"},{h:"曲牌体与板腔体",t:"曲牌体按既有曲牌填词、联缀成出，结构严谨、文辞讲究，昆曲为代表；板腔体以一个基本调为基础，靠板式（散板、慢板、中板、快板）和宫调变化发展唱腔，对比强烈、善于表现戏剧冲突，京剧、豫剧、秦腔为代表。"},{h:"场面与行当",t:"文场是管弦，托腔保调、渲染情境；武场是锣鼓，控制节奏、放大情绪，鼓师以鼓板和手势指挥全剧。行当分生、旦、净、丑，各有一套定腔与身段，脸谱、髯口、水袖都是程式的一部分。"}],works:[{name:"《牡丹亭·游园惊梦》",note:"昆曲 · 曲牌体"},{name:"《霸王别姬》",note:"京剧 · 皮黄腔"},{name:"《活捉三郎》",note:"川剧 · 高腔"},{name:"《花木兰》",note:"豫剧 · 梆子腔"}],exam:["四大声腔的源流、主奏乐器与代表剧种","曲牌体与板腔体在结构原则上的差别","京剧为什么以皮黄腔为主体声腔"],script:"第三单元，戏曲音乐。戏曲是把民歌、歌舞、说唱、器乐全部收进来的一门综合艺术，唱念做打俱全。它的来路很清楚：汉代角抵戏、南北朝歌舞戏、唐代参军戏，到宋杂剧、南宋南戏、元杂剧，再到明清传奇。声腔上，明代有弋阳、余姚、海盐、昆山四大声腔，清代形成高腔、昆腔、梆子、皮黄四大系统。音乐体制只有两条主干：曲牌体按曲牌填词联套，昆曲是代表；板腔体以一个基本调加板式变化发展，京剧、豫剧、秦腔是代表。乐队分文场武场，鼓师用鼓板指挥全剧，行当分生旦净丑，各有定腔定式。",link:{label:"资料库 · 传统戏剧 326 项",href:"./library.html?cat=%E4%BC%A0%E7%BB%9F%E6%88%8F%E5%89%A7"}},{id:"shuochang-music",index:"肆",title:"说唱音乐",subtitle:"SHUOCHANG · NARRATIVE SINGING",accent:"#2f7d6a",brief:"一人多角，说中带唱，把长篇故事说进茶馆里。",points:["说与唱结合、以叙事为主，又称曲艺音乐","三大特征：叙事性、叙事与代言结合、音乐紧贴语言","唱腔结构四类：板腔体、曲牌体、单曲体、主插体","六大类别：鼓词、弹词、道情、牌子曲、琴书、走唱","北有京韵大鼓，南有苏州弹词"],sections:[{h:"京韵大鼓 · 北方的鼓词",t:"由河北木板大鼓经刘宝全等人改革而成：改河间方言为北京音，说京白、唱京韵，加三弦、四胡、琵琶伴奏，吸收京剧的咬字与身段。唱腔属板腔体，有慢板、快板、垛板、住板，唱词以七字句为主。代表曲目《丑末寅初》《剑阁闻铃》，刘宝全称“鼓王”，骆玉笙为“女鼓王”。"},{h:"苏州弹词 · 南方的说书",t:"用吴语说唱，讲究“说、噱、弹、唱”：说表分官白、私白、咕白、表白；噱是放噱逗笑；弹是三弦琵琶自弹自唱、互相托衬；唱是吟诵体的“书调”，一曲百唱。演出有单档、双档、三个档，流派有俞调、马调、陈调，代表曲目《杜十娘》《新木兰辞》。"},{h:"历史与形态",t:"战国《荀子·成相篇》是和杵而歌的劳动歌曲，汉代有说唱俑，唐代变文是曲艺正式成立的标志，宋代诸宫调是第一个高峰，元明清出现弹词、鼓词、道情、莲花落。表演形式有单口、对口、帮唱、拆唱、群唱、走唱六种，一人可兼多角，跳进跳出。"}],works:[{name:"《丑末寅初》",note:"京韵大鼓"},{name:"《剑阁闻铃》",note:"京韵大鼓"},{name:"《杜十娘》",note:"苏州弹词"},{name:"《新木兰辞》",note:"苏州弹词"}],exam:["变文、诸宫调在曲艺史上的位置","板腔体与曲牌体在说唱中的具体运用","京韵大鼓与苏州弹词在方言、乐器上的差异"],script:"第四单元，说唱音乐，也叫曲艺音乐。它把说和唱结合起来讲故事，有三个特征：一是叙事性，用半说半唱、似说似唱的曲调叙述；二是叙事与代言结合，一人多角，既当说书人又当剧中人；三是音乐紧贴语言，声调、语调先立起来，音乐再放大它。唱腔结构分板腔体、曲牌体、单曲体、主插体四类。曲种分鼓词、弹词、道情、牌子曲、琴书、走唱六大类。北方代表是京韵大鼓，刘宝全改革木板大鼓而成，鼓板击节、三弦四胡伴奏，《丑末寅初》《剑阁闻铃》最著名；南方代表是苏州弹词，吴语说唱，“说噱弹唱”四功，三弦琵琶自弹自唱，俞调、马调、陈调三大流派。",link:{label:"资料库 · 曲艺 154 项",href:"./library.html?cat=%E6%9B%B2%E8%89%BA"}},{id:"instrumental-music",index:"伍",title:"民间器乐",subtitle:"FOLK INSTRUMENTAL MUSIC",accent:"#4a7fb5",brief:"从一支唢呐到一队丝竹，纯器乐也在讲故事。",points:["两条线：独奏（笛、笙、唢呐、二胡、琵琶、筝、鼓）与合奏乐种","四大类别：吹打乐、丝竹乐、鼓吹乐、锣鼓乐","乐种：江南丝竹、广东音乐、福建南音、河北吹歌、山西八大套、十番锣鼓","曲式：循环体、变奏体、联曲体，板腔思维也渗入器乐","名曲：二泉映月、十面埋伏、百鸟朝凤、喜相逢、步步高"],sections:[{h:"独奏 · 一件乐器的性格",t:"二胡《二泉映月》用滑音、揉弦与运弓写心境；琵琶《十面埋伏》以轮指、扫弦、煞弦写战争；笛子《喜相逢》用吐音、滑音写重逢的急切；唢呐《百鸟朝凤》靠循环换气模仿鸟鸣。独奏曲往往把乐器的绝技与地方音乐语言绑在一起。"},{h:"合奏乐种 · 一方水土的音色",t:"江南丝竹讲“花、细、轻、雅”，支声复调让笛、二胡、琵琶、扬琴同中有异，《欢乐歌》《行街》最常演；广东音乐音色明亮、加花繁密，《步步高》《旱天雷》流传极广；福建南音保存唐宋遗韵，被称为“中国音乐史上的活化石”；北方则有河北吹歌、山西八大套、鲁西南鼓吹与十番锣鼓。"},{h:"曲式与织体",t:"循环体以一个短小曲调反复再现（如《句句双》），变奏体在主题上层层加花（如《喜相逢》），联曲体把若干曲牌按段落连缀（如《十六板》）。合奏多用支声性织体：各乐器共用一条骨架旋律，各自加花，形成“和而不同”的音响。"}],works:[{name:"《二泉映月》",note:"二胡 · 华彦钧"},{name:"《十面埋伏》",note:"琵琶 · 武套"},{name:"《百鸟朝凤》",note:"唢呐 · 山东民间乐曲"},{name:"《步步高》",note:"广东音乐 · 吕文成"}],exam:["吹打、丝竹、鼓吹、锣鼓四类的划分依据","江南丝竹与广东音乐在音色与织体上的差别","循环体、变奏体、联曲体的听辨"],script:"第五单元，民间器乐。民间器乐分独奏和合奏两条线。独奏看乐器的性格：二胡《二泉映月》用滑音和运弓写心境，琵琶《十面埋伏》用轮指扫弦写战争，笛子《喜相逢》用吐音写急切，唢呐《百鸟朝凤》用循环换气学鸟叫。合奏看一方水土的音色：江南丝竹讲花细轻雅，支声复调让几件乐器同中有异；广东音乐明亮繁密，《步步高》人人会哼；福建南音保存唐宋遗韵；北方有河北吹歌、山西八大套和十番锣鼓。曲式上常用循环体、变奏体和联曲体，骨架旋律加各声部加花，就是民间合奏最典型的织体思维。",link:{label:"资料库 · 传统音乐 367 项",href:"./library.html?cat=%E4%BC%A0%E7%BB%9F%E9%9F%B3%E4%B9%90"}}];var x,Lt,It,Nt,kt,Ot,Ft;class Se extends H{constructor({accent:e="#c9a227",jacket:s="#2c3444",seed:o=0}={}){super();G(this,x);this.seed=o,this.phase=o*1.7,this.baseY=this.position.y,_(this,x,Lt).call(this,e,s),_(this,x,It).call(this),_(this,x,Nt).call(this),_(this,x,kt).call(this),_(this,x,Ot).call(this),_(this,x,Ft).call(this),this.traverse(i=>{i.isMesh&&(i.castShadow=!1)})}update(e){const{phase:s}=this;this.position.y=this.baseY+Math.sin(e*1.5+s)*.008,this.rotation.y=Math.sin(e*.28+s)*.06,this.head.rotation.y=Math.sin(e*.45+s*1.3)*.16,this.head.rotation.x=Math.sin(e*.33+s)*.05;for(const{mesh:o,side:i}of this.arms)o.rotation.z=i*.12+Math.sin(e*.9+s+i)*.035,o.rotation.x=Math.sin(e*.7+s)*.05}}x=new WeakSet,Lt=function(e,s){this.materials={skin:new y({color:"#e8c9a8",roughness:.85}),cloth:new y({color:s,roughness:.85,emissive:new M(s).multiplyScalar(.25)}),pants:new y({color:"#1c2129",roughness:.95}),hair:new y({color:"#14141a",roughness:.6}),accent:new y({color:e,roughness:.5,metalness:.15,emissive:new M(e).multiplyScalar(.18)})}},It=function(){const{pants:e}=this.materials,s=new k(.082,.072,.78,12),o=new y({color:"#0f1216",roughness:.9});for(const i of[-.105,.105]){const n=new h(s,e);n.position.set(i,.39,0),this.add(n);const r=new h(new B(.14,.07,.26),o);r.position.set(i,.035,.04),this.add(r)}},Nt=function(){const{cloth:e,accent:s}=this.materials,o=new h(new k(.205,.255,.62,18),e);o.position.y=1.09,this.add(o);const i=new h(new ct(.115,.02,8,20),s);i.rotation.x=Math.PI/2,i.position.y=1.4,this.add(i)},kt=function(){const{cloth:e,skin:s}=this.materials,o=new Kt(.062,.4,6,12);this.arms=[];for(const i of[-1,1]){const n=new h(o,e);n.position.set(i*.27,1.18,0),n.rotation.z=i*.12,this.add(n),this.arms.push({mesh:n,side:i});const r=new h(new V(.06,10,10),s);r.position.set(i*.305,.94,0),this.add(r)}},Ot=function(){const{skin:e,hair:s}=this.materials,o=new h(new k(.05,.055,.09,10),e);o.position.y=1.44,this.add(o),this.head=new H,this.head.position.y=1.56,this.add(this.head);const i=new h(new V(.132,20,16),e);this.head.add(i);const n=new h(new V(.142,20,16,0,Math.PI*2,0,Math.PI*.44),s);n.position.y=.012,n.scale.set(1.02,1.04,1.02),this.head.add(n);const r=new h(new V(.075,12,12),s);r.position.set(0,.035,-.1),this.head.add(r)},Ft=function(){const e=new h(new Pt(1.15,1.15),new P({map:xe(),transparent:!0,depthWrite:!1,opacity:.55}));e.rotation.x=-Math.PI/2,e.position.y=.012,this.add(e)};function xe(){const a=document.createElement("canvas");a.width=128,a.height=128;const t=a.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.22)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const s=new Ct(a);return s.colorSpace=dt,s}let Te=class{constructor(){this.group=new H,this.group.name="Symbol";const t=new y({color:7298117,metalness:.35,roughness:.72,envMapIntensity:.6});this.group.add(new h(new ct(.62,.02,12,120),t));for(let e=0;e<7;e+=1){const s=-.37+e/6*.74,o=new h(new B(1.06,.006,.012),t);o.position.set(0,s,.03),this.group.add(o)}for(let e=0;e<13;e+=1){const s=e/12,o=new h(new V(.016,8,8),t);o.position.set(-.32+s*.64,0,.03),this.group.add(o)}this.group.position.set(0,5.66,0)}update(t){this.group.rotation.z=t*.12;const e=1+Math.sin(t*.9)*.025;this.group.scale.set(e,e,e)}};const I='"Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif';function Q(a,t){const e=document.createElement("canvas");return e.width=a,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function K(a,{repeat:t=null,anisotropy:e=4}={}){const s=new Ct(a);return s.colorSpace=dt,s.anisotropy=e,t&&(s.wrapS=gt,s.wrapT=gt,s.repeat.set(t[0],t[1])),s.needsUpdate=!0,s}function it(a,t,e,s=.05,o=6e3){for(let i=0;i<o;i+=1){const n=Math.random()*t,r=Math.random()*e,l=Math.random()*s;a.fillStyle=Math.random()>.5?`rgba(255,255,255,${l})`:`rgba(0,0,0,${l})`,a.fillRect(n,r,1,1)}}function Me(a,t,e){const s=[];let o="";for(const i of t){const n=o+i;a.measureText(n).width>e&&o?(s.push(o),o=i):o=n}return o&&s.push(o),s}function Ee(){const{canvas:a,ctx:t}=Q(1024,1024),e=128;for(let s=0;s<1024/e;s+=1){const o=30+Math.random()*12;t.fillStyle=`rgb(${o+14},${o+6},${o-4})`,t.fillRect(0,s*e,1024,e);for(let n=0;n<26;n+=1){const r=s*e+Math.random()*e;t.strokeStyle=`rgba(0,0,0,${.04+Math.random()*.07})`,t.lineWidth=1,t.beginPath(),t.moveTo(0,r);for(let l=0;l<=1024;l+=64)t.lineTo(l,r+Math.sin(l*.01+n)*2.4);t.stroke()}t.fillStyle="rgba(0,0,0,0.55)",t.fillRect(0,s*e,1024,2);const i=s%2*340;t.fillRect(i,s*e,2,e),t.fillRect((i+512)%1024,s*e,2,e)}return it(t,1024,1024,.05,9e3),K(a,{repeat:[7,7]})}function Pe(){const{canvas:a,ctx:t}=Q(512,512),e=t.createLinearGradient(0,0,0,512);return e.addColorStop(0,"#1b1e23"),e.addColorStop(.55,"#15181c"),e.addColorStop(1,"#101317"),t.fillStyle=e,t.fillRect(0,0,512,512),it(t,512,512,.07,7e3),K(a,{repeat:[4,2]})}function Ce(a){const s=1.3333333333333333,{canvas:o,ctx:i}=Q(Math.round(1536*s),Math.round(1020*s));i.scale(s,s);const n=i.createLinearGradient(0,0,1536,1020);n.addColorStop(0,"#12161d"),n.addColorStop(.55,"#0e1218"),n.addColorStop(1,"#0a0d11"),i.fillStyle=n,i.fillRect(0,0,1536,1020);for(const[w,C,ft]of[[.18,.2,420],[.85,.9,380]]){const ot=i.createRadialGradient(1536*w,1020*C,0,1536*w,1020*C,ft);ot.addColorStop(0,`${a.accent}18`),ot.addColorStop(1,`${a.accent}00`),i.fillStyle=ot,i.beginPath(),i.arc(1536*w,1020*C,ft,0,Math.PI*2),i.fill()}it(i,1536,1020,.03,6e3),i.strokeStyle="rgba(201,162,39,0.5)",i.lineWidth=3,i.strokeRect(38,38,1460,944),i.strokeStyle="rgba(201,162,39,0.18)",i.lineWidth=1.5,i.strokeRect(50,50,1436,920),i.textBaseline="top",i.fillStyle=a.accent,i.font=`130px ${I}`,i.fillText(a.index,104,96),i.fillStyle="rgba(201,162,39,0.65)",i.fillRect(104,258,92,4),i.fillStyle="rgba(232,226,212,0.55)",i.font='26px "Helvetica Neue",Arial,sans-serif',i.fillText(a.subtitle,104,292);const r=104;i.font=`700 ${r}px ${I}`,i.fillStyle="#f7f2e6",i.textAlign="center";const l=1386,m=132;for(let w=0;w<a.title.length;w+=1)i.fillText(a.title[w],l,m+w*(r+20));i.textAlign="left",i.font=`38px ${I}`;let f=404;const d=58,v=1066;for(const w of a.points.slice(0,4)){i.fillStyle=a.accent,i.beginPath(),i.arc(110,f+20,5,0,Math.PI*2),i.fill(),i.fillStyle="rgba(245,242,234,0.95)";for(const C of Me(i,w,v))i.fillText(C,140,f),f+=d;f+=14}const b=118,E=108,T=1020-b-92;return i.fillStyle="rgba(168,48,42,0.92)",i.fillRect(E,T,b,b),i.strokeStyle="rgba(255,255,255,0.75)",i.lineWidth=2.5,i.strokeRect(E+9,T+9,b-18,b-18),i.fillStyle="#f6efe2",i.font=`600 36px ${I}`,i.textAlign="center",i.textBaseline="middle",i.fillText("民",E+b/2,T+40),i.fillText("音",E+b/2,T+80),i.textBaseline="top",i.textAlign="left",i.fillStyle="rgba(220,214,200,0.42)",i.font=`24px ${I}`,i.fillText("省一流课程 · 中国民族民间音乐概论",258,892),K(o,{anisotropy:16})}function Ae(){const{canvas:a,ctx:t}=Q(1024,1024),e=512;t.clearRect(0,0,1024,1024),t.strokeStyle="rgba(201,162,39,0.45)",t.lineWidth=4,t.beginPath(),t.arc(e,e,470,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(201,162,39,0.22)",t.lineWidth=2,t.beginPath(),t.arc(e,e,430,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(201,162,39,0.3)";for(let s=0;s<36;s+=1){const o=s/36*Math.PI*2,i=360,n=396;t.beginPath(),t.moveTo(e+Math.cos(o)*i,e+Math.sin(o)*i),t.lineTo(e+Math.cos(o)*n,e+Math.sin(o)*n),t.stroke()}return t.fillStyle="rgba(232,224,206,0.75)",t.textAlign="center",t.textBaseline="middle",t.font=`600 54px ${I}`,t.fillText("中 国 民 族 民 间 音 乐",e,e-40),t.font=`600 54px ${I}`,t.fillText("概 论",e,e+40),K(a)}function Re(){const{canvas:a,ctx:t}=Q(512,512),e=t.createRadialGradient(256,256,20,256,256,300);return e.addColorStop(0,"#20252c"),e.addColorStop(1,"#0a0c0f"),t.fillStyle=e,t.fillRect(0,0,512,512),it(t,512,512,.04,3e3),K(a)}const F=13.2,De=104,wt=12.55,St=92,L={w:4.2,h:2.8,cy:2.62};var D,Ut,Bt,zt;class Le{constructor(t,e){G(this,D);this.scene=t,this.units=e,this.group=new H,this.group.name="Hall",t.add(this.group),this.panelMeshes=[],this.zones=[],this.avatars=[],this.panelSize=L,_(this,D,Ut).call(this),_(this,D,Bt).call(this),_(this,D,zt).call(this),this.symbol=new Te,this.group.add(this.symbol.group)}update(t){var e;(e=this.symbol)==null||e.update(t);for(const s of this.avatars)s.update(t);for(const s of this.zones)s.orb.rotation.y=t*.5,s.orb.rotation.x=Math.sin(t*.4)*.2,s.orb.position.y=1.08+Math.sin(t*1.2+s.index)*.03}}D=new WeakSet,Ut=function(){const t=N.degToRad(De),e=new h(new Z(14.6,72),new y({map:Ee(),color:"#b4ab9c",roughness:.72,metalness:.12,envMapIntensity:.35}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.group.add(e);const s=new h(new Z(3.4,64),new P({map:Ae(),transparent:!0,opacity:.65,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.02,this.group.add(s);const o=new h(new Z(14.6,72),new y({map:Re(),color:"#333333",roughness:1}));o.rotation.x=Math.PI/2,o.position.y=6.2,this.group.add(o);const i=new h(new k(F,F,6.2,96,1,!0,Math.PI-t/2,t),new y({map:Pe(),roughness:.94,metalness:.06,side:et}));i.position.y=3.1,this.group.add(i);const n=new y({color:"#1e232a",roughness:.78,metalness:.22,envMapIntensity:.6});for(let m=0;m<=22;m+=1){const f=Math.PI-t/2+m/22*t,d=new h(new B(.16,6.1,.1),n);d.position.set(Math.sin(f)*(F-.16),3.1,Math.cos(f)*(F-.16)),d.rotation.y=f,this.group.add(d)}const r=new h(new k(F-.08,F-.08,.05,96,1,!0,Math.PI-t/2,t),new P({color:"#8c7320",side:et,transparent:!0,opacity:.5}));r.position.y=.06,this.group.add(r);const l=new h(new ct(2.55,.04,8,72),new P({color:"#ffe9a8",toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.y=5.92,this.group.add(l)},Bt=function(){const t=this.scene;t.add(new Zt(10335444,1448480,1.05)),t.add(new qt(16777215,.42));const e=new bt(16773848,1.05);e.position.set(5,13,9),t.add(e);const s=new bt(10467544,.55);s.position.set(-7,7,-10),t.add(s);const o=new lt(16770736,22,20,1.9);o.position.set(0,4.8,0),t.add(o)},zt=function(){const t=Ie(this.units.length);this.units.forEach((e,s)=>{const o=t[s],i=new H;i.name=`Zone-${e.id}`,i.position.copy(o.pos),i.rotation.y=o.rotY,this.group.add(i);const n=new h(new B(L.w+.26,L.h+.22,.14),new $t({color:"#0b0e12",roughness:.42,metalness:.55,clearcoat:.5,clearcoatRoughness:.4}));n.position.set(0,L.cy,.07),i.add(n);const r=Ce(e),l=new h(new Pt(L.w,L.h),new P({map:r,toneMapped:!0}));l.position.set(0,L.cy,.15),l.userData.unitIndex=s,i.add(l),this.panelMeshes.push(l);const m=new h(new B(3.2,.045,.05),new P({color:new M(e.accent).multiplyScalar(1.6),toneMapped:!1}));m.position.set(0,4.16,.24),i.add(m);const f=new h(new Jt(2.1,1.15,24,1,!0),new P({color:e.accent,transparent:!0,opacity:.04,side:te,depthWrite:!1,blending:X}));f.position.set(0,4.8,.26),i.add(f);const d=new h(new Z(1.55,32),new P({color:e.accent,transparent:!0,opacity:.1,depthWrite:!1,blending:X}));d.rotation.x=-Math.PI/2,d.position.set(0,.03,1.9),i.add(d);const v=new Se({accent:e.accent,jacket:["#2c3444","#3a2f2c","#2f2a3c","#26383a","#2b3244"][s%5],seed:s});v.position.set(2.05,0,.85),v.rotation.y=.16+(s%2===0?.06:-.06),i.add(v),this.avatars.push(v);const b=new lt(new M(e.accent),14,8,1.8);b.position.set(.6,4.2,1.6),i.add(b);const E=new h(new k(.34,.4,.9,16),new y({color:"#1a2027",roughness:.6,metalness:.35}));E.position.set(-1.72,.45,1.25),i.add(E);const T=new h(new ee(.19,1),new y({color:e.accent,roughness:.18,metalness:.7,emissive:new M(e.accent).multiplyScalar(.9)}));T.position.set(-1.72,1.08,1.25),T.userData.unitIndex=s,i.add(T),this.zones.push({index:s,unit:e,anchor:o.pos.clone(),normal:o.normal.clone(),orb:T})})};function Ie(a){const t=[];for(let e=0;e<a;e+=1){const s=a===1?.5:e/(a-1),o=N.degToRad(-St/2+s*St);t.push({pos:new p(Math.sin(o)*wt,0,-Math.cos(o)*wt),rotY:-o,normal:new p(-Math.sin(o),0,Math.cos(o)),theta:o})}return t}const Ne=55,ke=4.2,Oe=2.8,Fe=2.62,q={pos:[0,4.9,8.9],target:[0,2.25,-4.2]},Ue=a=>a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;class Be{constructor(t,e){this.camera=t,this.hall=e,this.index=-1,this.aspect=1,this.tween=null,this.lookYaw=0,this.lookPitch=0,this.dragging=!1,this.lastPointer=null,this.lift=0,this.basePos=new p(0,6.4,12.5),this.baseTarget=new p(0,2.1,-2.5),t.position.copy(this.basePos),t.lookAt(this.baseTarget)}fitDistance(){const t=N.degToRad(Ne),e=2*Math.atan(Math.tan(t/2)*this.aspect),s=ke/2/Math.tan(e/2),o=Oe/2/Math.tan(t/2);return N.clamp(Math.max(s,o)*1.35,6.6,10)}poseFor(t){if(t<0)return{pos:new p(q.pos[0],this.aspect<1?5.75:q.pos[1],this.aspect<1?12.9:q.pos[2]),target:new p(...q.target)};const e=this.hall.zones[t],s=this.fitDistance();return{pos:e.anchor.clone().add(e.normal.clone().multiplyScalar(s)).add(new p(0,2.45,0)),target:e.anchor.clone().add(e.normal.clone().multiplyScalar(.22)).add(new p(0,Fe-.08,0))}}focus(t,{immediate:e=!1}={}){const s=this.poseFor(t);if(this.index=t,this.lookYaw=0,this.lookPitch=0,e){this.basePos.copy(s.pos),this.baseTarget.copy(s.target),this.tween=null;return}this.tween={fromPos:this.basePos.clone(),fromTarget:this.baseTarget.clone(),toPos:s.pos,toTarget:s.target,t:0,duration:1.45}}setAspect(t){const e=Math.abs(t-this.aspect)>.01;if(this.aspect=t,e&&!this.tween){const s=this.poseFor(this.index);this.basePos.copy(s.pos),this.baseTarget.copy(s.target)}}setLift(t){this.lift=t}update(t,e){if(this.tween){this.tween.t+=t;const l=Ue(Math.min(1,this.tween.t/this.tween.duration));this.basePos.lerpVectors(this.tween.fromPos,this.tween.toPos,l),this.baseTarget.lerpVectors(this.tween.fromTarget,this.tween.toTarget,l),l>=1&&(this.tween=null)}const s=Math.sin(e*.22)*.045,o=Math.sin(e*.31+1.2)*.03,i=this.baseTarget.clone();i.y-=this.lift;const n=this.basePos.clone().sub(i);n.applyAxisAngle(new p(0,1,0),this.lookYaw);const r=i.clone().add(n);r.x+=s,r.y+=o+this.lookPitch,this.camera.position.copy(r),this.camera.lookAt(i)}onPointerDown(t){this.dragging=!0,this.lastPointer={x:t.clientX,y:t.clientY}}onPointerMove(t){if(!this.dragging||!this.lastPointer)return;const e=t.clientX-this.lastPointer.x,s=t.clientY-this.lastPointer.y;this.lastPointer={x:t.clientX,y:t.clientY},this.lookYaw=N.clamp(this.lookYaw+e*.0016,-.3,.3),this.lookPitch=N.clamp(this.lookPitch-s*.0016,-.25,.25)}onPointerUp(){this.dragging=!1,this.lastPointer=null}}const ze=`
  attribute float aSeed;
  attribute float aScale;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float s = aSeed * 6.2831;

    // 缓慢漂浮 + 绕厅心的极慢公转
    p.x += sin(uTime * 0.22 + s) * 0.55;
    p.y += sin(uTime * 0.31 + s * 1.7) * 0.42 + mod(aSeed * 3.0, 1.0) * 0.2;
    p.z += cos(uTime * 0.19 + s * 1.3) * 0.55;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // 越远越小，且随时间闪烁
    float twinkle = 0.45 + 0.55 * sin(uTime * 1.6 + s * 4.0);
    vAlpha = twinkle * clamp(1.0 - length(mv.xyz) / 26.0, 0.0, 1.0);
    gl_PointSize = clamp(aScale * uPixelRatio * (16.0 / -mv.z), 1.0, 18.0);
  }
`,He=`
  varying float vAlpha;

  void main() {
    // 圆形柔边点精灵
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, r);
    gl_FragColor = vec4(vec3(1.0, 0.94, 0.78) * glow, vAlpha * glow * 0.6);
  }
`,We=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,je=`
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // 竖向流动的噪声带，模拟缓慢落下的光幕
    float n = noise(vec2(vUv.x * 6.0, vUv.y * 1.6 - uTime * 0.05));
    float n2 = noise(vec2(vUv.x * 14.0 + uTime * 0.02, vUv.y * 3.0 - uTime * 0.08));
    float band = smoothstep(0.35, 0.95, n * 0.65 + n2 * 0.45);

    // 上下两端淡出
    float fade = smoothstep(0.0, 0.45, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));

    vec3 col = mix(uColorA, uColorB, vUv.y);
    gl_FragColor = vec4(col, band * fade * 0.18);
  }
`;var j,Ht,Wt;class Ye{constructor({count:t=900}={}){G(this,j);this.uniforms={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},this.dust=_(this,j,Ht).call(this,t),this.aurora=_(this,j,Wt).call(this),this.group=new H,this.group.name="Atmosphere",this.group.add(this.aurora,this.dust)}update(t){this.uniforms.uTime.value=t}onResize(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}}j=new WeakSet,Ht=function(t){const e=new Float32Array(t*3),s=new Float32Array(t),o=new Float32Array(t);for(let l=0;l<t;l+=1){const m=2.2+Math.random()*10.4,f=Math.random()*Math.PI*2;e[l*3]=Math.cos(f)*m,e[l*3+1]=.4+Math.random()*5.4,e[l*3+2]=Math.sin(f)*m,s[l]=Math.random(),o[l]=.6+Math.random()*1.6}const i=new At;i.setAttribute("position",new at(e,3)),i.setAttribute("aSeed",new at(s,1)),i.setAttribute("aScale",new at(o,1));const n=new R({uniforms:this.uniforms,vertexShader:ze,fragmentShader:He,transparent:!0,depthWrite:!1,blending:X}),r=new se(i,n);return r.frustumCulled=!1,r},Wt=function(){const t=new k(12.9,12.9,5.6,72,1,!0,Math.PI*.45,Math.PI*1.1),e=new R({uniforms:{uTime:this.uniforms.uTime,uColorA:{value:new M("#2a4a7a")},uColorB:{value:new M("#c9a227")}},vertexShader:We,fragmentShader:je,transparent:!0,depthWrite:!1,side:et,blending:X}),s=new h(t,e);return s.position.y=2.9,s};var A,jt,ht,Yt;class Ge{constructor({units:t,onSelect:e,onPlay:s,onToggleFreeLook:o}){G(this,A);var i;this.units=t,this.onSelect=e,this.onPlay=s,this.onToggleFreeLook=o,this.nav=document.querySelector("#nav"),this.card=document.querySelector("#card"),this.cardIndex=document.querySelector("#card-index-cn"),this.cardTitle=document.querySelector("#card-title"),this.cardSubtitle=document.querySelector("#card-subtitle"),this.cardPoints=document.querySelector("#card-points"),this.cardWorks=document.querySelector("#card-works"),this.cardSections=document.querySelector("#card-sections"),this.cardExam=document.querySelector("#card-exam"),this.cardLink=document.querySelector("#card-link"),this.cardBody=(i=this.card)==null?void 0:i.querySelector(".card-body"),this.cardScript=document.querySelector("#card-script"),this.cardPlay=document.querySelector("#card-play"),this.cardClose=document.querySelector("#card-close"),this.toastEl=document.querySelector("#toast"),this.loading=document.querySelector("#loading"),this.freeLookBtn=document.querySelector("#btn-freelook"),this.activeIndex=-1,this.currentUnit=null,this.toastTimer=0,this.buttons=[],_(this,A,jt).call(this),_(this,A,Yt).call(this)}setActive(t){this.activeIndex=t;for(const e of this.buttons)e.btn.classList.toggle("is-active",e.index===t)}setFreeLookState(t){this.freeLookBtn&&(this.freeLookBtn.classList.toggle("is-on",t),this.freeLookBtn.textContent=t?"自由视角 · 开":"自由视角")}openCard(t){const e=this.units[t];this.currentUnit=e,this.cardIndex.textContent=e.index,this.cardTitle.textContent=e.title,this.cardSubtitle.textContent=e.subtitle,this.cardScript.textContent=e.script,this.cardPoints.innerHTML="";for(const s of e.points){const o=document.createElement("li");o.textContent=s,this.cardPoints.appendChild(o)}if(this.cardWorks){this.cardWorks.innerHTML="";for(const s of e.works||[]){const o=document.createElement("li");o.innerHTML=`<span class="work-name">${s.name}</span><span class="work-note">${s.note}</span>`,this.cardWorks.appendChild(o)}}if(this.cardSections){this.cardSections.innerHTML="";for(const s of e.sections||[]){const o=document.createElement("div");o.className="card-section",o.innerHTML=`<h4>${s.h}</h4><p>${s.t}</p>`,this.cardSections.appendChild(o)}}if(this.cardExam&&(this.cardExam.innerHTML="",(e.exam||[]).length)){const s=document.createElement("h4");s.textContent="常见考点",this.cardExam.appendChild(s);for(const o of e.exam){const i=document.createElement("li");i.textContent=o,this.cardExam.appendChild(i)}}this.cardLink&&e.link?(this.cardLink.textContent=`→ ${e.link.label}`,this.cardLink.href=e.link.href,this.cardLink.hidden=!1):this.cardLink&&(this.cardLink.hidden=!0),this.cardBody&&(this.cardBody.scrollTop=0),this.card.style.setProperty("--accent",e.accent),this.card.hidden=!1,document.body.classList.add("card-open"),requestAnimationFrame(()=>this.card.classList.add("is-open")),this.cardPlay.textContent="▶ 播放讲解"}closeCard(){this.card.classList.remove("is-open"),document.body.classList.remove("card-open"),this.currentUnit=null,setTimeout(()=>{this.card.hidden=!0},260)}setPlayState(t){if(!this.currentUnit)return;const e={playing:"⏸ 暂停讲解",paused:"▶ 继续播放",ended:"▶ 重新播放",missing:"▶ 播放讲解（音频待接入）",idle:"▶ 播放讲解"};this.cardPlay.textContent=e[t]||e.idle,this.cardPlay.classList.toggle("is-playing",t==="playing")}toast(t,e=2600){this.toastEl.textContent=t,this.toastEl.hidden=!1,clearTimeout(this.toastTimer),requestAnimationFrame(()=>this.toastEl.classList.add("is-open")),this.toastTimer=setTimeout(()=>{this.toastEl.classList.remove("is-open"),setTimeout(()=>{this.toastEl.hidden=!0},240)},e)}setLoading(t){const e=this.loading.querySelector(".loading-bar i");e&&(e.style.width=`${Math.round(t*100)}%`)}hideLoading(){this.setLoading(1),setTimeout(()=>{this.loading.classList.add("is-hidden"),setTimeout(()=>{this.loading.hidden=!0},520)},180)}fail(t){this.loading.innerHTML=`<div class="loading-inner"><p>${t}</p></div>`}}A=new WeakSet,jt=function(){_(this,A,ht).call(this,"总览","OVERVIEW",-1),this.units.forEach((t,e)=>_(this,A,ht).call(this,t.title,t.subtitle,e))},ht=function(t,e,s){const o=document.createElement("button");return o.type="button",o.className="nav-btn",o.dataset.index=String(s),o.innerHTML=`<span class="nav-cn">${t}</span><span class="nav-sub">${e}</span>`,o.addEventListener("click",()=>this.onSelect(s)),this.nav.appendChild(o),this.buttons.push({btn:o,index:s}),o},Yt=function(){var t;this.cardClose.addEventListener("click",()=>{this.closeCard(),this.onSelect(-1)}),this.cardPlay.addEventListener("click",()=>{this.currentUnit&&this.onPlay(this.currentUnit.id)}),(t=this.freeLookBtn)==null||t.addEventListener("click",()=>this.onToggleFreeLook()),window.addEventListener("keydown",e=>{if(e.key>="1"&&e.key<="9"){const s=Number(e.key)-1;s<this.units.length&&this.onSelect(s)}(e.key==="0"||e.key==="Escape")&&(this.closeCard(),this.onSelect(-1)),(e.key==="f"||e.key==="F")&&this.onToggleFreeLook(),e.key===" "&&this.currentUnit&&(e.preventDefault(),this.onPlay(this.currentUnit.id))})};class Ve{constructor({onState:t,onMissing:e}){this.onState=t,this.onMissing=e,this.el=new Audio,this.el.preload="auto",this.currentId=null,this.el.addEventListener("play",()=>{var s;return(s=this.onState)==null?void 0:s.call(this,"playing",this.currentId)}),this.el.addEventListener("pause",()=>{var s;return(s=this.onState)==null?void 0:s.call(this,"paused",this.currentId)}),this.el.addEventListener("ended",()=>{var s;return(s=this.onState)==null?void 0:s.call(this,"ended",this.currentId)}),this.el.addEventListener("error",()=>{var s,o;this.currentId&&((s=this.onState)==null||s.call(this,"missing",this.currentId),(o=this.onMissing)==null||o.call(this,this.currentId))})}url(t){return new URL(`./audio/${t}.mp3`,document.baseURI).href}async toggle(t){var e,s,o,i;if(this.currentId===t){if(this.el.paused)try{await this.el.play()}catch(n){(e=this.onState)==null||e.call(this,"missing",this.currentId),(s=this.onMissing)==null||s.call(this,this.currentId)}else this.el.pause();return}this.stop(),this.currentId=t,this.el.src=this.url(t),this.el.currentTime=0;try{await this.el.play()}catch(n){(o=this.onState)==null||o.call(this,"missing",t),(i=this.onMissing)==null||i.call(this,t)}}stop(){var t;this.el.paused||this.el.pause(),this.currentId=null,(t=this.onState)==null||t.call(this,"idle",null)}}class Xe{constructor(){var t,e,s,o;this.el=document.querySelector("#guide"),this.openBtn=document.querySelector("#btn-guide"),this.closeBtn=document.querySelector("#guide-close"),this.backdrop=(t=this.el)==null?void 0:t.querySelector(".guide-inner"),(e=this.openBtn)==null||e.addEventListener("click",()=>this.show()),(s=this.closeBtn)==null||s.addEventListener("click",()=>this.hide()),(o=this.el)==null||o.addEventListener("click",i=>{i.target===this.el&&this.hide()}),window.addEventListener("keydown",i=>{i.key==="Escape"&&this.isOpen()&&this.hide()})}isOpen(){return!!(this.el&&!this.el.hidden)}show(){var t;this.el&&(this.el.hidden=!1,requestAnimationFrame(()=>this.el.classList.add("is-open")),(t=this.closeBtn)==null||t.focus({preventScroll:!0}))}hide(){this.el&&(this.el.classList.remove("is-open"),setTimeout(()=>{this.el.hidden=!0},240))}autoShow(t=420){setTimeout(()=>this.show(),t)}}const Gt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Y{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Qe=new ie(-1,1,1,-1,0,1);class Ke extends At{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const Ze=new Ke;class ut{constructor(t){this._mesh=new h(Ze,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Qe)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Vt extends Y{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof R?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=st.clone(t.uniforms),this.material=new R({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ut(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xt extends Y{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const o=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class qe extends Y{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $e{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new u);this._width=s.width,this._height=s.height,e=new J(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vt(Gt),this.copyPass.material.blending=oe,this.clock=new Rt}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let o=0,i=this.passes.length;o<i;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),n.needsSwap){if(s){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}xt!==void 0&&(n instanceof xt?s=!0:n instanceof qe&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new u);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Je extends Y{constructor(t,e,s=null,o=null,i=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new M}render(t,e,s){const o=t.autoClear;t.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),t.autoClear=o}}const ts={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new M(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class W extends Y{constructor(t,e,s,o){super(),this.strength=e!==void 0?e:1,this.radius=s,this.threshold=o,this.resolution=t!==void 0?new u(t.x,t.y):new u(256,256),this.clearColor=new M(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new J(i,n,{type:tt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const v=new J(i,n,{type:tt});v.texture.name="UnrealBloomPass.h"+d,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const b=new J(i,n,{type:tt});b.texture.name="UnrealBloomPass.v"+d,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),i=Math.round(i/2),n=Math.round(n/2)}const r=ts;this.highPassUniforms=st.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new u(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const f=Gt;this.copyUniforms=st.clone(f.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:X,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new M,this.oldClearAlpha=1,this.basic=new P,this.fsQuad=new ut(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(s,o);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,o),this.renderTargetsVertical[i].setSize(s,o),this.separableBlurMaterials[i].uniforms.invSize.value=new u(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(t,e,s,o,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=W.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=W.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeperableBlurMaterial(t){const e=[];for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new R({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new u(.5,.5)},direction:{value:new u(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new R({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}W.BlurDirectionX=new u(1,0);W.BlurDirectionY=new u(0,1);const es={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ss extends Y{constructor(){super();const t=es;this.uniforms=st.clone(t.uniforms),this.material=new ae({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ut(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===le?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===he?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ce?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===de?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ue&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const is={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new u(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		precision highp float;

		uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

		//----------------------------------------------------------------------------------
		// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
		// SDK Version: v3.00
		// Email:       gameworks@nvidia.com
		// Site:        http://developer.nvidia.com/
		//
		// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
		//
		// Redistribution and use in source and binary forms, with or without
		// modification, are permitted provided that the following conditions
		// are met:
		//  * Redistributions of source code must retain the above copyright
		//    notice, this list of conditions and the following disclaimer.
		//  * Redistributions in binary form must reproduce the above copyright
		//    notice, this list of conditions and the following disclaimer in the
		//    documentation and/or other materials provided with the distribution.
		//  * Neither the name of NVIDIA CORPORATION nor the names of its
		//    contributors may be used to endorse or promote products derived
		//    from this software without specific prior written permission.
		//
		// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
		// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
		// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
		// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
		// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
		// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
		// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
		// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
		// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
		// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
		// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
		//
		//----------------------------------------------------------------------------------

		#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
		#endif

		/*--------------------------------------------------------------------------*/
		#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
		#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
		/*--------------------------------------------------------------------------*/

		#define NUM_SAMPLES 5

		// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
		float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
		}

		/*============================================================================

									FXAA3 QUALITY - PC

		============================================================================*/

		/*--------------------------------------------------------------------------*/
		vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
		) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
				if(earlyExit) FxaaDiscard;
			#else
				if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
				// locate the edge
				vec2 dirToEdge;
				dirToEdge.x = contrastE > contrastW ? 1. : -1.;
				dirToEdge.y = contrastS > contrastN ? 1. : -1.;
				// . 2 .      . 1 .
				// 1 0 2  ~=  0 0 1
				// . 1 .      . 0 .

				// tap 2 pixels and see which ones are "outside" the edge, to
				// determine if the edge is vertical or horizontal

				vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongH = contrast( rgbaM, rgbaAlongH );
				// . 1 .
				// 0 0 1
				// . 0 H

				vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongV = contrast( rgbaM, rgbaAlongV );
				// V 1 .
				// 0 0 1
				// . 0 .

				relativeVContrast = matchAlongV - matchAlongH;
				relativeVContrast *= fxaaQualityinvEdgeThreshold;

				if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
					// 1 1 .
					// 0 0 1
					// . 0 1

					// do a simple blur
					return mix(
						rgbaM,
						(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
						.4
					);
				}

				horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {

				float increment = float(i + 1);

				if(!doneN) {
					nDist += increment;
					posN = posM + offNP * nDist;
					vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
					doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
					iterationsUsedN = i;
				}

				if(!doneP) {
					pDist += increment;
					posP = posM - offNP * pDist;
					vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
					doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
					iterationsUsedP = i;
				}

				if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
				doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
				doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
				rgbaM,
				rgbaN,
				dist * .5
			);
		}

		void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
				vUv,
				tDiffuse,
				resolution,
				edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
				invEdgeDetectionQuality
			);

		}
	`};class os{constructor(t,e,s){this.renderer=t,this.scene=e,this.camera=s,this.enabled=!0,this.available=!1;try{const o=t.getDrawingBufferSize(new u);this.composer=new $e(t),this.composer.addPass(new Je(e,s)),this.bloom=new W(o,.52,.6,.95),this.composer.addPass(this.bloom),this.fxaa=new Vt(is),this.composer.addPass(this.fxaa),this.composer.addPass(new ss),this.setSize(window.innerWidth,window.innerHeight),this.available=!0}catch(o){console.warn("[PostFX] 后处理不可用，回落到直接渲染",o),this.available=!1}}setSize(t,e){if(!this.available)return;this.composer.setSize(t,e);const s=this.renderer.getPixelRatio();this.fxaa&&this.fxaa.material.uniforms.resolution.value.set(1/(t*s),1/(e*s))}setEnabled(t){this.enabled=!!t&&this.available}render(){if(this.enabled&&this.available){this.composer.render();return}this.renderer.render(this.scene,this.camera)}dispose(){var t,e;this.available&&(this.composer.passes.forEach(s=>{var o;return(o=s.dispose)==null?void 0:o.call(s)}),(e=(t=this.composer).dispose)==null||e.call(t))}}const Tt={type:"change"},pt={type:"start"},Xt={type:"end"},$=new fe,Mt=new me,as=Math.cos(70*N.DEG2RAD),g=new p,S=2*Math.PI,c={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rt=1e-6;class ns extends pe{constructor(t,e=null){super(t,e),this.state=c.NONE,this.enabled=!0,this.target=new p,this.cursor=new p,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:z.ROTATE,MIDDLE:z.DOLLY,RIGHT:z.PAN},this.touches={ONE:U.ROTATE,TWO:U.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new p,this._lastQuaternion=new yt,this._lastTargetPosition=new p,this._quat=new yt().setFromUnitVectors(t.up,new p(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vt,this._sphericalDelta=new vt,this._scale=1,this._panOffset=new p,this._rotateStart=new u,this._rotateEnd=new u,this._rotateDelta=new u,this._panStart=new u,this._panEnd=new u,this._panDelta=new u,this._dollyStart=new u,this._dollyEnd=new u,this._dollyDelta=new u,this._dollyDirection=new p,this._mouse=new u,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ls.bind(this),this._onPointerDown=rs.bind(this),this._onPointerUp=hs.bind(this),this._onContextMenu=gs.bind(this),this._onMouseWheel=us.bind(this),this._onKeyDown=ps.bind(this),this._onTouchStart=fs.bind(this),this._onTouchMove=ms.bind(this),this._onMouseDown=cs.bind(this),this._onMouseMove=ds.bind(this),this._interceptControlDown=bs.bind(this),this._interceptControlUp=_s.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tt),this.update(),this.state=c.NONE}update(t=null){const e=this.object.position;g.copy(e).sub(this.target),g.applyQuaternion(this._quat),this._spherical.setFromVector3(g),this.autoRotate&&this.state===c.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=S:s>Math.PI&&(s-=S),o<-Math.PI?o+=S:o>Math.PI&&(o-=S),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=n!=this._spherical.radius}if(g.setFromSpherical(this._spherical),g.applyQuaternion(this._quatInverse),e.copy(this.target).add(g),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){const r=g.length();n=this._clampDistance(r*this._scale);const l=r-n;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),i=!!l}else if(this.object.isOrthographicCamera){const r=new p(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=l!==this.object.zoom;const m=new p(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(r),this.object.updateMatrixWorld(),n=g.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):($.origin.copy(this.object.position),$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($.direction))<as?this.object.lookAt(this.target):(Mt.setFromNormalAndCoplanarPoint(this.object.up,this.target),$.intersectPlane(Mt,this.target))))}else if(this.object.isOrthographicCamera){const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>rt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rt||this._lastTargetPosition.distanceToSquared(this.target)>rt?(this.dispatchEvent(Tt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?S/60*this.autoRotateSpeed*t:S/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){g.setFromMatrixColumn(e,0),g.multiplyScalar(-t),this._panOffset.add(g)}_panUp(t,e){this.screenSpacePanning===!0?g.setFromMatrixColumn(e,1):(g.setFromMatrixColumn(e,0),g.crossVectors(this.object.up,g)),g.multiplyScalar(t),this._panOffset.add(g)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;g.copy(o).sub(this.target);let i=g.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*i/s.clientHeight,this.object.matrix),this._panUp(2*e*i/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=t-s.left,i=e-s.top,n=s.width,r=s.height;this._mouse.x=o/n*2-1,this._mouse.y=-(i/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(S*this._rotateDelta.x/e.clientHeight),this._rotateUp(S*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(S*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-S*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(S*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-S*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(s,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,o=t.pageY-e.y,i=Math.sqrt(s*s+o*o);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),o=.5*(t.pageX+s.x),i=.5*(t.pageY+s.y);this._rotateEnd.set(o,i)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(S*this._rotateDelta.x/e.clientHeight),this._rotateUp(S*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,o=t.pageY-e.y,i=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,i),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const n=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(n,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new u,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function rs(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function ls(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function hs(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xt),this.state=c.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cs(a){let t;switch(a.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=c.DOLLY;break;case z.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=c.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=c.ROTATE}break;case z.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=c.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=c.PAN}break;default:this.state=c.NONE}this.state!==c.NONE&&this.dispatchEvent(pt)}function ds(a){switch(this.state){case c.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case c.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case c.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function us(a){this.enabled===!1||this.enableZoom===!1||this.state!==c.NONE||(a.preventDefault(),this.dispatchEvent(pt),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(Xt))}function ps(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function fs(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case U.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=c.TOUCH_ROTATE;break;case U.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=c.TOUCH_PAN;break;default:this.state=c.NONE}break;case 2:switch(this.touches.TWO){case U.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=c.TOUCH_DOLLY_PAN;break;case U.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=c.TOUCH_DOLLY_ROTATE;break;default:this.state=c.NONE}break;default:this.state=c.NONE}this.state!==c.NONE&&this.dispatchEvent(pt)}function ms(a){switch(this._trackPointer(a),this.state){case c.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case c.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case c.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case c.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=c.NONE}}function gs(a){this.enabled!==!1&&a.preventDefault()}function bs(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _s(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class ys{constructor(t,e){this.camera=t,this.active=!1,this.controls=new ns(t,e),this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.22,this.idleMs=4e3,this.lastInput=0,this.controls.addEventListener("start",()=>{this.controls.autoRotate=!1,this.lastInput=performance.now()}),this.controls.addEventListener("end",()=>{this.lastInput=performance.now()}),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=.7,this.controls.panSpeed=.5,this.controls.minDistance=3.2,this.controls.maxDistance=18,this.controls.minPolarAngle=Math.PI*.15,this.controls.maxPolarAngle=Math.PI*.52,this.controls.target.set(0,2.2,0),this.controls.enabled=!1,this.controls.update()}enter(t=null){t&&this.controls.target.copy(t),this.controls.enabled=!0,this.active=!0,this.controls.autoRotate=!0,this.lastInput=performance.now(),this.controls.update()}exit(){this.controls.enabled=!1,this.controls.autoRotate=!1,this.active=!1}toggle(t){return this.active?this.exit():this.enter(t),this.active}update(){this.active&&(!this.controls.autoRotate&&performance.now()-this.lastInput>this.idleMs&&(this.controls.autoRotate=!0),this.controls.update())}dispose(){this.controls.dispose()}}class vs{constructor(){this.clock=new Rt,this.firstFrame=!0,this.pointer={down:!1,moved:0,x:0,y:0,t:0}}start(){const t=new URLSearchParams(window.location.search);this.embed=t.get("embed")==="1",this.embed&&document.body.classList.add("is-embed"),this.init(),this.createScene(),this.createHall(),this.createPostFX(),this.createUI(),this.bindEvents(),this.applyDeepLink(),this.animate(),this.guide.autoShow(520),setTimeout(()=>{this.ui.toast("点底部单元或展板开始漫游，F 键可切自由视角",3400)},1600)}init(){this.canvas=document.querySelector("#stage");try{this.renderer=new ge({canvas:this.canvas,antialias:window.devicePixelRatio<2,powerPreference:"high-performance",alpha:!1})}catch(t){throw document.querySelector("#loading").innerHTML='<div class="loading-inner"><p>当前浏览器不支持 WebGL，建议换用 Chrome / Safari 最新版打开。</p></div>',t}this.renderer.setPixelRatio(this.embed?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=dt,this.renderer.toneMapping=Dt,this.renderer.toneMappingExposure=.95,this.camera=new be(55,window.innerWidth/window.innerHeight,.1,140)}createScene(){this.scene=new Et,this.scene.background=new M("#080a0d"),this.scene.fog=new _e(526861,.016);const t=new ye(this.renderer);this.envRT=t.fromScene(new we,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.28,t.dispose()}createHall(){this.hall=new Le(this.scene,nt),this.rig=new Be(this.camera,this.hall),this.atmosphere=new Ye({count:window.innerWidth<860?520:900}),this.scene.add(this.atmosphere.group),this.freeLook=new ys(this.camera,this.canvas)}createPostFX(){const t=new URLSearchParams(window.location.search);this.postFX=new os(this.renderer,this.scene,this.camera),this.postFX.setEnabled(!this.embed&&t.get("fx")!=="0")}createUI(){this.narration=new Ve({onState:t=>{var e;return(e=this.ui)==null?void 0:e.setPlayState(t)},onMissing:()=>{this.toastLocked||(this.toastLocked=!0,this.ui.toast("讲解音频待接入：把 mp3 放到 public/audio/ 目录即可"),setTimeout(()=>{this.toastLocked=!1},4e3))}}),this.ui=new Ge({units:nt,onSelect:t=>this.select(t),onPlay:t=>this.narration.toggle(t),onToggleFreeLook:()=>this.toggleFreeLook()}),this.guide=new Xe}select(t,{immediate:e=!1}={}){this.freeLook.active&&(this.freeLook.exit(),this.ui.setFreeLookState(!1),e=!0),this.rig.focus(t,{immediate:e}),this.ui.setActive(t),t>=0?(this.ui.openCard(t),this.rig.setLift(window.innerWidth<860?1.15:0)):(this.rig.setLift(0),this.ui.closeCard(),this.narration.stop())}toggleFreeLook(){if(this.freeLook.active){this.freeLook.exit(),this.rig.focus(this.rig.index,{immediate:!0}),this.ui.setFreeLookState(!1),this.ui.toast("已回到导览视角");return}this.freeLook.enter(this.rig.baseTarget.clone()),this.ui.setFreeLookState(!0),this.ui.toast("自由视角：拖动旋转、滚轮缩放，再按 F 回到导览")}bindEvents(){const t=this.canvas;t.addEventListener("pointerdown",e=>{this.freeLook.active||(this.pointer.down=!0,this.pointer.moved=0,this.pointer.x=e.clientX,this.pointer.y=e.clientY,this.pointer.t=performance.now(),this.rig.onPointerDown(e))}),t.addEventListener("pointermove",e=>{!this.pointer.down||this.freeLook.active||(this.pointer.moved+=Math.abs(e.clientX-this.pointer.x)+Math.abs(e.clientY-this.pointer.y),this.pointer.x=e.clientX,this.pointer.y=e.clientY,this.rig.onPointerMove(e))}),t.addEventListener("pointerup",e=>{if(this.freeLook.active)return;this.pointer.down=!1,this.rig.onPointerUp(),this.pointer.moved<10&&performance.now()-this.pointer.t<600&&this.pick(e)}),t.addEventListener("pointercancel",()=>{this.pointer.down=!1,this.rig.onPointerUp()}),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),200))}pick(t){var n;const e=this.canvas.getBoundingClientRect(),s=new u((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);(n=this.raycaster)!=null||(this.raycaster=new ve),this.raycaster.setFromCamera(s,this.camera);const o=this.raycaster.intersectObjects(this.hall.panelMeshes,!1)[0],i=o==null?void 0:o.object.userData.unitIndex;typeof i=="number"&&this.select(i)}applyDeepLink(){const t=Number(new URLSearchParams(window.location.search).get("unit"));this.onResize(),this.rig.focus(-1,{immediate:!0}),this.ui.setActive(-1),Number.isInteger(t)&&t>=1&&t<=nt.length&&this.select(t-1,{immediate:!0})}onResize(){var o,i;const t=window.innerWidth,e=window.innerHeight,s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.rig.setAspect(this.camera.aspect),(o=this.postFX)==null||o.setSize(t,e),(i=this.atmosphere)==null||i.onResize(s)}animate(){const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;this.hall.update(e),this.atmosphere.update(e),this.freeLook.active?this.freeLook.update():this.rig.update(t,e),this.postFX.render(),this.firstFrame&&(this.firstFrame=!1,this.ui.hideLoading()),requestAnimationFrame(()=>this.animate())}}new vs().start();
