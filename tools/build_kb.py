# -*- coding: utf-8 -*-
"""
把展厅里的五大板块内容，整理成可直接上传到「超星 AI 知识库」的文档。

输出：
  knowledge-base/*.md          便于版本管理与人工校订
  knowledge-base/*.docx        超星知识库通常接受 Word / PDF
  knowledge-base/00-课程总纲.md

用法：python3 tools/build_kb.py
依赖：python-docx
"""

import os
import re
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "knowledge-base")

COURSE = {
    "title": "中国民族民间音乐概论",
    "subtitle": "省一流课程 · AI 知识库语料",
    "intro": (
        "本课程以中国各民族各地区的传统音乐为对象，按民歌、民间歌舞音乐、戏曲音乐、"
        "说唱音乐、民间器乐五大板块展开，讲授各类体裁的形态特征、代表作品与文化语境，"
        "并训练学生听辨、分析与教学转化的能力。"
    ),
    "objectives": [
        "能准确说出五大类体裁的定义、分类标准与代表性曲种、曲目。",
        "能从旋律、节奏、调式、曲式、演唱（奏）方式五个维度描述作品特征。",
        "能结合方言、劳动方式、民俗场景解释音乐形态的成因。",
        "能把传统音乐素材转化为中小学音乐课堂的教学设计。",
    ],
    "assessment": [
        "听辨：给出音频片段，判断体裁、曲种与地区。",
        "分析：对指定作品做形态分析（调式、曲式、节奏特征）。",
        "实践：以某一板块为素材，完成一节 15 分钟微课设计。",
    ],
}

UNITS = [
    {
        "id": "folk-song",
        "no": "第一单元",
        "title": "民歌",
        "en": "Folk Song",
        "definition": (
            "民歌是劳动人民在长期的生活与劳动中集体创作、口头传唱、并在流传中不断加工的民族歌曲，"
            "是民族音乐中最基础、最贴近生活的体裁。"
        ),
        "features": [
            "口头性：不依赖乐谱，靠口耳相传，演唱即创作。",
            "集体性：在群体劳动与民俗活动中形成，作者多不可考。",
            "变异性：同一首曲子在不同地区、不同歌者口中会派生多种变体。",
            "地域性：旋律走向、方言声调、润腔方式与当地语言、地貌、生产方式直接相关。",
        ],
        "types": [
            (
                "号子",
                "伴随集体劳动演唱，一领众和，节奏与劳动强度、动作节律一致；曲调简洁、句式短促，"
                "常出现呼应式的领合结构。代表：《川江船夫号子》《澧水船夫号子》《打硪歌》。",
            ),
            (
                "山歌",
                "在山野田间演唱，以抒情为主；节奏自由、常用散板与自由延长，音域宽、音区高，"
                "句幅舒展。代表：《走西口》《小河淌水》《赶牲灵》《槐花几时开》；陕北信天游、"
                "客家山歌、内蒙古长调均属此类。",
            ),
            (
                "小调",
                "流传于城镇集市，结构规整、曲调细腻，多有用乐器伴奏，题材广泛，常带叙事性。"
                "代表：《茉莉花》《绣荷包》《沂蒙山小调》《孟姜女》。",
            ),
        ],
        "form": [
            "调式以五声（宫商角徵羽）为主，徵调式、羽调式常见，南方多羽、北方多徵。",
            "节奏：号子方正有力，山歌自由舒展，小调规整对称。",
            "润腔：滑音、倚音、颤音、甩腔等装饰性强，与方言声调高度绑定。",
            "结构：两句体、四句体为主，山歌常见上下句，小调常见起承转合。",
        ],
        "points": [
            "民歌三大体裁的划分标准是演唱场合与功能，不是地区。",
            "号子的核心是“节奏跟着劳动走”，山歌的核心是“自由抒情”，小调的核心是“规整传唱”。",
            "民歌的变异性是口头传统的必然结果，同一曲调可有数十种变体。",
        ],
        "script": (
            "民歌是劳动人民在生活与劳动中集体创作、口耳相传的歌曲。它分三大体裁：号子用于集体劳动，"
            "一领众和，节奏跟着劳动走；山歌产生在山野田间，节奏自由、声音高亢，用来抒情；小调流传在城镇，"
            "结构规整、曲调细腻。像《川江船夫号子》《走西口》《茉莉花》，分别就是这三类体裁的代表。"
        ),
    },
    {
        "id": "dance-music",
        "no": "第二单元",
        "title": "民间歌舞音乐",
        "en": "Folk Dance Music",
        "definition": (
            "民间歌舞音乐是伴随民间舞蹈演唱、演奏的音乐，歌、舞、乐三位一体，"
            "在节庆、祭祀、民俗活动中承担娱乐与仪式的双重功能。"
        ),
        "features": [
            "歌、舞、乐一体：唱词、舞步、锣鼓与丝竹共同构成完整表演。",
            "节奏鲜明：以 2/4 拍为主，重拍突出，律动感强，便于群体整齐动作。",
            "结构灵活：多为曲牌联缀，段落可增可减，随现场情绪伸缩。",
            "地方色彩浓：道具（扇、手绢、花鼓、花灯）与舞步各具地域特征。",
        ],
        "types": [
            (
                "秧歌（北方）",
                "东北秧歌泼辣红火、陕北秧歌舒展大方、山东鼓子秧歌刚劲有力、河北秧歌幽默诙谐；"
                "以锣鼓领奏，唢呐吹奏曲牌，常见“跑场子—对唱—小戏”的结构。",
            ),
            (
                "花灯（西南）",
                "云南花灯、贵州花灯为代表，歌舞并重，多用胡琴、笛子与打击乐，曲调流畅抒情。",
            ),
            (
                "花鼓（中南、华东）",
                "安徽花鼓灯被誉为“东方芭蕾”，湖南花鼓、湖北花鼓兼有歌舞与小戏形态。",
            ),
            (
                "采茶（江南）",
                "江西采茶、福建采茶源自茶山劳动，曲调轻快，后发展为采茶戏。",
            ),
            (
                "其他",
                "新疆赛乃姆、藏族锅庄与弦子、东北二人转，均属歌舞音乐范畴。",
            ),
        ],
        "form": [
            "节拍：以 2/4 为主，强弱分明；部分少数民族歌舞用 3/4、5/8 等特殊节律。",
            "伴奏：锣、鼓、镲为骨架，唢呐、笛、二胡、三弦为旋律，形成“锣鼓—丝竹”双层。",
            "唱腔：多为分节歌，一领众和，衬词衬腔丰富（如“呀呼嗨”“哎嗨哟”）。",
        ],
        "points": [
            "判断歌舞音乐的关键是“是否配合舞蹈动作”，而非是否有唱。",
            "北方重锣鼓与秧歌步，南方重花灯、采茶与丝竹，是地域生产方式的反映。",
            "秧歌、花鼓灯后来大量发展为地方小戏，是戏曲的重要源头之一。",
        ],
        "script": (
            "民间歌舞把歌、舞、乐合为一体，锣鼓掌握节奏，丝竹托住旋律。北方最典型的是秧歌，"
            "东北秧歌泼辣红火，陕北秧歌舒展大方，山东鼓子秧歌刚劲有力；南方则有云南花灯、安徽花鼓灯、"
            "江西采茶。一场歌舞通常先跑场子打开场面，再对唱抒情，最后用小戏收尾。"
        ),
    },
    {
        "id": "xiqu-music",
        "no": "第三单元",
        "title": "戏曲音乐",
        "en": "Xiqu · Chinese Opera Music",
        "definition": (
            "戏曲音乐是戏曲艺术中的声乐与器乐部分，承担塑造人物、推进情节、渲染气氛的功能，"
            "是中国传统音乐中发展最成熟、体系最庞大的体裁。"
        ),
        "features": [
            "综合性：唱、念、做、打融为一体，音乐与表演程式严格配合。",
            "程式性：唱腔、锣鼓点、曲牌均有固定程式，演员在程式中创造。",
            "戏剧性：通过板式变化、调式转换、节奏对比推动情绪起伏。",
            "地方性：以方言为基础，形成三百多个剧种、四大声腔系统。",
        ],
        "systems": [
            (
                "曲牌体",
                "以固定曲牌为基本单位，按剧情需要联缀成套，字少腔多、旋律性强。"
                "代表：昆曲、高腔系统各剧种。",
            ),
            (
                "板腔体",
                "以一个基本曲调为基础，通过板式（原板、慢板、快板、散板、摇板等）变化与"
                "调式、宫调转换发展而成。代表：京剧、豫剧、秦腔、越剧。",
            ),
        ],
        "shengqiang": [
            "高腔：源于弋阳腔，一唱众和、锣鼓助节、不被管弦，代表川剧高腔、湘剧高腔。",
            "昆腔：水磨调，曲笛伴奏，吐字行腔讲究，代表昆曲。",
            "梆子腔：枣木梆子击节，板胡主奏，高亢激越，代表秦腔、晋剧、豫剧（豫东调）。",
            "皮黄腔：西皮（欢快跳跃）与二黄（沉稳悲凉）合称，代表京剧、汉剧、粤剧。",
        ],
        "band": [
            "文场：管弦乐器，京胡、京二胡、月琴、三弦、笛、唢呐等，负责唱腔托腔与曲牌。",
            "武场：打击乐器，板鼓、大锣、小锣、铙钹，掌控节奏、烘托武打与情绪。",
            "鼓师（司鼓）以鼓板和手势指挥全场，是戏曲乐队实际的核心。",
        ],
        "points": [
            "区分曲牌体与板腔体：前者换“曲牌”，后者换“板式”。",
            "京剧声腔为西皮、二黄，合称“皮黄”；昆曲属曲牌体，被称为“百戏之祖”。",
            "文场管弦、武场打击，鼓师指挥，是戏曲乐队的固定分工。",
        ],
        "script": (
            "戏曲音乐有两大体制：曲牌体按固定曲牌填词，昆曲是代表；板腔体以一个基本曲调为基础，"
            "通过板式变化发展，京剧、豫剧、秦腔都属于这一类。声腔上分高腔、昆腔、梆子腔、皮黄腔四大系统。"
            "乐队分文场和武场，鼓师用鼓板和手势指挥整个舞台。"
        ),
    },
    {
        "id": "shuochang-music",
        "no": "第四单元",
        "title": "说唱音乐",
        "en": "Shuochang · Narrative Singing",
        "definition": (
            "说唱音乐又称曲艺音乐，是把“说”与“唱”结合起来、以叙述故事为主的表演艺术，"
            "一人可饰多角，伴奏精简，长篇书目可连说数月。"
        ),
        "features": [
            "说唱结合：以说带唱、以唱辅说，语言是音乐的基础。",
            "叙事为主：以第三人称叙述为主，兼作人物代言，跳进跳出。",
            "一人多角：演员通过声音、语气、身段转换角色，不需换装。",
            "伴奏精简：三弦、琵琶、二胡、鼓板即可支撑全场。",
        ],
        "types": [
            ("鼓词类", "以鼓板击节，大三弦伴奏，唱腔铿锵。代表：京韵大鼓、西河大鼓、乐亭大鼓、京东大鼓。"),
            ("弹词类", "琵琶、三弦自弹自唱，吴语软糯。代表：苏州弹词、扬州弹词、长沙弹词。"),
            ("道情类", "源自道教说唱，渔鼓、简板伴奏。代表：陕北道情、河南坠子（由道情与莺歌柳合流）。"),
            ("牌子曲类", "以曲牌联缀演唱故事。代表：单弦牌子曲、四川清音、河南曲子。"),
            ("琴书类", "以扬琴为主要伴奏。代表：山东琴书、北京琴书、徐州琴书。"),
            ("走唱类", "边舞边唱、走街串巷。代表：二人转、莲花落、凤阳花鼓。"),
        ],
        "form": [
            "唱腔结构：板腔体（如京韵大鼓）、曲牌体（如单弦）、单曲体（如某些时调小曲）。",
            "语言：依字行腔，字正腔圆，方言声调决定旋律走向。",
            "节奏：以语言节奏为基础，散板、垛句、快板交替，形成叙事张力。",
        ],
        "points": [
            "说唱与戏曲的分界：说唱是“叙述体”，演员跳进跳出；戏曲是“代言体”，演员化身角色。",
            "京韵大鼓以刘宝全、骆玉笙为代表，骆玉笙《重整河山待后生》广为流传。",
            "苏州弹词以“说噱弹唱”四功见长，蒋月泉蒋调影响最大。",
        ],
        "script": (
            "说唱又叫曲艺，把说与唱结合，以讲故事为主。它分鼓词、弹词、道情、牌子曲、琴书、走唱等类别："
            "京韵大鼓用鼓板和三弦，唱腔铿锵；苏州弹词用琵琶三弦，吴侬软语；山东琴书、四川清音各有风味。"
            "演员一人多角，跳进跳出，一件乐器就能撑起一部长书。"
        ),
    },
    {
        "id": "instrumental-music",
        "no": "第五单元",
        "title": "民间器乐",
        "en": "Folk Instrumental Music",
        "definition": (
            "民间器乐是用民族乐器演奏的纯器乐形式，包括独奏与合奏，"
            "在节庆、仪式、戏曲说唱伴奏与自娱中广泛存在。"
        ),
        "features": [
            "乐器体系完备：吹、拉、弹、打四类齐全，传统上以“八音”（金石土革丝木匏竹）分类。",
            "合奏乐种地域性强：一地一乐种，编制、曲目、演奏风格各不相同。",
            "曲式成熟：循环体、变奏体、联曲体、板腔体四大类。",
            "与民俗绑定：婚丧嫁娶、庙会节庆是器乐生存的主要场景。",
        ],
        "types": [
            ("吹打乐", "吹管与打击并重，气氛热烈。代表：河北吹歌、苏南吹打、西安鼓乐、浙江吹打。"),
            ("丝竹乐", "以笛、二胡、琵琶、扬琴等丝竹乐器为主，风格清雅。代表：江南丝竹、广东音乐、潮州弦诗、福建南音。"),
            ("鼓吹乐", "以唢呐、管子主奏，配以锣鼓。代表：山东鼓吹、辽宁鼓吹、山西八大套。"),
            ("锣鼓乐", "纯打击乐合奏，节奏复杂。代表：山西威风锣鼓、天津法鼓、湖南土家族打溜子。"),
        ],
        "pieces": [
            ("二胡", "《二泉映月》（华彦钧）、《江河水》、《赛马》"),
            ("琵琶", "《十面埋伏》、《夕阳箫鼓》、《彝族舞曲》"),
            ("古筝", "《渔舟唱晚》、《战台风》、《高山流水》（河南/山东/浙江等版本）"),
            ("笛子", "《喜相逢》、《鹧鸪飞》、《牧民新歌》"),
            ("唢呐", "《百鸟朝凤》、《一枝花》"),
            ("笙", "《凤凰展翅》"),
            ("古琴", "《流水》、《广陵散》、《潇湘水云》"),
            ("合奏", "江南丝竹《欢乐歌》《行街》、广东音乐《步步高》《雨打芭蕉》、福建南音《梅花操》"),
        ],
        "points": [
            "民族器乐四大类：吹打乐、丝竹乐、鼓吹乐、锣鼓乐。",
            "《二泉映月》为二胡曲，华彦钧（阿炳）作；《百鸟朝凤》为唢呐曲；《十面埋伏》为琵琶曲。",
            "江南丝竹流行于苏南、浙西、上海一带，风格“小、轻、细、雅”。",
        ],
        "script": (
            "民间器乐分吹打乐、丝竹乐、鼓吹乐和锣鼓乐四类。独奏方面，二胡有《二泉映月》，琵琶有《十面埋伏》，"
            "笛子有《喜相逢》，唢呐有《百鸟朝凤》；合奏方面，江南丝竹的《欢乐歌》、广东音乐的《步步高》、"
            "福建南音都极有特色。曲式常用循环体、变奏体和联曲体，用旋律本身来完成叙事。"
        ),
    },
]

FAQ = [
    ("民歌三大体裁怎么区分？", "看演唱场合与功能：号子伴随集体劳动、一领众和、节奏与劳动同步；山歌在山野田间自由抒情、节奏自由、音域宽；小调在城镇流传、结构规整、多有伴奏，题材广泛。"),
    ("什么是民歌的变异性？", "民歌靠口耳相传，没有固定谱本，同一曲调在不同地区、不同歌者口中会产生旋律、歌词、润腔上的差异，形成大量变体，这就是变异性。"),
    ("号子为什么多用一领众和？", "号子产生于集体劳动，领唱者负责发令与调剂情绪，众和者统一动作与呼吸，领合结构直接服务于劳动协作。"),
    ("山歌为什么节奏自由、音区高？", "山歌在开阔的山野田间演唱，需要远距离传声，因而音区高、句幅长；同时不受劳动节律约束，所以节奏自由、常用散板。"),
    ("什么是曲牌体和板腔体？", "曲牌体以固定曲牌为基本单位，按剧情联缀成套，昆曲为代表；板腔体以一个基本曲调为基础，通过板式（慢板、原板、快板、散板等）变化发展，京剧、豫剧为代表。"),
    ("戏曲四大声腔是哪四个？", "高腔、昆腔、梆子腔、皮黄腔。高腔一唱众和、锣鼓助节；昆腔用曲笛、水磨调；梆子腔以梆子击节、板胡主奏；皮黄腔含西皮与二黄。"),
    ("京剧的西皮和二黄有什么区别？", "西皮节奏紧凑、音程跳动大，情绪欢快激越；二黄节奏舒缓、级进为主，情绪沉稳悲凉。二者合称皮黄腔。"),
    ("戏曲的“文场”“武场”分别指什么？", "文场指管弦乐部分，如京胡、京二胡、月琴、三弦、笛、唢呐，负责托腔与曲牌；武场指打击乐部分，如板鼓、大锣、小锣、铙钹，掌控节奏与气氛。鼓师为全场指挥。"),
    ("昆曲为什么被称为“百戏之祖”？", "昆曲形成早、体系完整，曲牌体、行腔、表演程式对后世众多剧种产生深远影响，故有“百戏之祖”之称，2001 年被联合国教科文组织列为首批“人类口头和非物质遗产代表作”。"),
    ("说唱音乐与戏曲音乐的根本区别是什么？", "说唱是叙述体，演员以第三人称讲故事，一人多角、跳进跳出；戏曲是代言体，演员化身剧中人物，通过唱念做打塑造角色。"),
    ("说唱音乐分哪几类？", "通常分为鼓词、弹词、道情、牌子曲、琴书、走唱六类，另有杂曲小调一类。"),
    ("京韵大鼓的代表人物和代表作品？", "刘宝全、白云鹏、骆玉笙为代表。骆玉笙演唱的《重整河山待后生》流传最广。"),
    ("苏州弹词的“四功”是什么？", "说、噱、弹、唱。以吴语演唱，琵琶三弦自弹自唱，蒋月泉创立的蒋调影响最大。"),
    ("民间歌舞音乐的结构通常怎样？", "常见“跑场子—对唱—小戏”三段式：先以集体舞打开场面，再进入对唱抒情段落，最后以小型戏曲段落收尾。"),
    ("秧歌有哪些主要流派？", "东北秧歌、陕北秧歌、山东鼓子秧歌、河北秧歌等，风格分别为泼辣红火、舒展大方、刚劲有力、幽默诙谐。"),
    ("安徽花鼓灯为什么被称为“东方芭蕾”？", "花鼓灯歌舞并重，舞步轻盈、身段讲究、锣鼓与舞姿配合紧密，舞蹈性强，因而有“东方芭蕾”之誉。"),
    ("民间器乐分哪四大类？", "吹打乐、丝竹乐、鼓吹乐、锣鼓乐。"),
    ("《二泉映月》《百鸟朝凤》《十面埋伏》分别是什么乐器演奏？", "《二泉映月》为二胡曲，华彦钧（阿炳）作曲；《百鸟朝凤》为唢呐曲；《十面埋伏》为琵琶曲。"),
    ("江南丝竹的艺术特点是什么？", "流行于苏南、浙西、上海一带，编制以笛、二胡、琵琶、扬琴、三弦为主，风格“小、轻、细、雅”，各乐器围绕同一旋律加花变奏，默契配合。"),
    ("民族器乐的常见曲式有哪几种？", "循环体、变奏体、联曲体、板腔体四类。"),
    ("传统“八音”分类指什么？", "按制作材料分为金、石、土、革、丝、木、匏、竹八类，是先秦以来的乐器分类法。"),
    ("本课程五大板块的学习顺序为什么这样安排？", "先民歌（最基础的声乐体裁），再歌舞（歌舞台一的综合形态），进而戏曲（综合性最强、体系最庞大），旁及说唱（叙述性声乐），最后器乐（纯器乐形态），由简到繁、由声乐到器乐。"),
]


def safe_name(text):
    return re.sub(r"[\\/:*?\"<>|\s]+", "-", text)


def md_for_unit(u):
    lines = [
        f"# {u['no']}　{u['title']}（{u['en']}）",
        "",
        "## 一、定义",
        u["definition"],
        "",
        "## 二、总体特征",
    ]
    lines += [f"- {x}" for x in u["features"]]
    lines.append("")

    if "types" in u:
        lines += ["## 三、分类", ""]
        for name, desc in u["types"]:
            lines += [f"### {name}", desc, ""]

    if "systems" in u:
        lines += ["## 三、两大体制", ""]
        for name, desc in u["systems"]:
            lines += [f"### {name}", desc, ""]

    if "shengqiang" in u:
        lines += ["## 四、四大声腔", ""]
        lines += [f"- {x}" for x in u["shengqiang"]]
        lines.append("")

    if "band" in u:
        lines += ["## 五、乐队编制", ""]
        lines += [f"- {x}" for x in u["band"]]
        lines.append("")

    if "pieces" in u:
        lines += ["## 四、代表曲目", "", "| 乐器 | 代表作品 |", "| --- | --- |"]
        for inst, works in u["pieces"]:
            lines.append(f"| {inst} | {works} |")
        lines.append("")

    if "form" in u:
        lines += ["## 六、音乐形态", ""]
        lines += [f"- {x}" for x in u["form"]]
        lines.append("")

    lines += ["## 七、教学要点", ""]
    lines += [f"- {x}" for x in u["points"]]
    lines.append("")

    lines += ["## 八、讲解词（展厅音频文本）", "", u["script"], ""]
    return "\n".join(lines)


def add_heading(doc, text, level=1):
    p = doc.add_heading(text, level=level)
    for run in p.runs:
        run.font.color.rgb = RGBColor(0x1F, 0x2A, 0x37)
        run.font.name = "微软雅黑"
    return p


def body(doc, text, bold=False, size=11):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(size)
    run.font.name = "宋体"
    return p


def docx_for_unit(u):
    doc = Document()
    doc.styles["Normal"].font.name = "宋体"
    add_heading(doc, f"{u['no']}　{u['title']}", 0)
    body(doc, u["en"], size=10)

    add_heading(doc, "一、定义", 1)
    body(doc, u["definition"])

    add_heading(doc, "二、总体特征", 1)
    for x in u["features"]:
        doc.add_paragraph(x, style="List Bullet")

    if "types" in u:
        add_heading(doc, "三、分类", 1)
        for name, desc in u["types"]:
            body(doc, name, bold=True, size=11)
            body(doc, desc)

    if "systems" in u:
        add_heading(doc, "三、两大体制", 1)
        for name, desc in u["systems"]:
            body(doc, name, bold=True, size=11)
            body(doc, desc)

    if "shengqiang" in u:
        add_heading(doc, "四、四大声腔", 1)
        for x in u["shengqiang"]:
            doc.add_paragraph(x, style="List Bullet")

    if "band" in u:
        add_heading(doc, "五、乐队编制", 1)
        for x in u["band"]:
            doc.add_paragraph(x, style="List Bullet")

    if "pieces" in u:
        add_heading(doc, "四、代表曲目", 1)
        table = doc.add_table(rows=1, cols=2)
        table.style = "Light Grid Accent 1"
        hdr = table.rows[0].cells
        hdr[0].text = "乐器"
        hdr[1].text = "代表作品"
        for inst, works in u["pieces"]:
            cells = table.add_row().cells
            cells[0].text = inst
            cells[1].text = works

    if "form" in u:
        add_heading(doc, "六、音乐形态", 1)
        for x in u["form"]:
            doc.add_paragraph(x, style="List Bullet")

    add_heading(doc, "七、教学要点", 1)
    for x in u["points"]:
        doc.add_paragraph(x, style="List Bullet")

    add_heading(doc, "八、讲解词", 1)
    body(doc, u["script"])

    return doc


def build():
    os.makedirs(OUT, exist_ok=True)

    # 总纲
    outline_md = [
        f"# {COURSE['title']}",
        "",
        f"> {COURSE['subtitle']}",
        "",
        "## 课程简介",
        COURSE["intro"],
        "",
        "## 教学目标",
    ]
    outline_md += [f"- {x}" for x in COURSE["objectives"]]
    outline_md += ["", "## 考核方式"]
    outline_md += [f"- {x}" for x in COURSE["assessment"]]
    outline_md += ["", "## 内容结构", "", "| 单元 | 板块 | 核心内容 |", "| --- | --- | --- |"]
    core = {
        "民歌": "号子、山歌、小调三大体裁及其形态特征",
        "民间歌舞音乐": "秧歌、花灯、花鼓、采茶，歌舞台一",
        "戏曲音乐": "曲牌体与板腔体、四大声腔、文场武场",
        "说唱音乐": "鼓词、弹词、道情、牌子曲、琴书、走唱",
        "民间器乐": "吹打、丝竹、鼓吹、锣鼓四大类与代表曲目",
    }
    for u in UNITS:
        outline_md.append(f"| {u['no']} | {u['title']} | {core.get(u['title'], '')} |")
    outline_md += [
        "",
        "## 使用说明",
        "本知识库语料由课程团队依据教学大纲整理，与线上展厅的五个展区一一对应。",
        "提问时可直接使用“某体裁的定义/分类/代表作品/艺术特征”等问法。",
        "",
    ]
    with open(os.path.join(OUT, "00-课程总纲.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(outline_md))

    # 单元
    for u in UNITS:
        base = f"{u['no']}-{u['title']}"
        with open(os.path.join(OUT, base + ".md"), "w", encoding="utf-8") as f:
            f.write(md_for_unit(u))
        docx_for_unit(u).save(os.path.join(OUT, base + ".docx"))

    # FAQ
    faq_md = ["# 常见问题与考点速查", ""]
    for i, (q, a) in enumerate(FAQ, 1):
        faq_md += [f"**Q{i}. {q}**", "", a, ""]
    with open(os.path.join(OUT, "06-常见问题.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(faq_md))

    # 合并成一本，方便一次性上传
    doc = Document()
    doc.styles["Normal"].font.name = "宋体"
    add_heading(doc, COURSE["title"], 0)
    body(doc, COURSE["subtitle"], size=10)
    add_heading(doc, "课程简介", 1)
    body(doc, COURSE["intro"])
    add_heading(doc, "教学目标", 1)
    for x in COURSE["objectives"]:
        doc.add_paragraph(x, style="List Bullet")
    add_heading(doc, "考核方式", 1)
    for x in COURSE["assessment"]:
        doc.add_paragraph(x, style="List Bullet")

    for u in UNITS:
        doc.add_page_break()
        add_heading(doc, f"{u['no']}　{u['title']}", 1)
        body(doc, u["definition"])
        add_heading(doc, "总体特征", 2)
        for x in u["features"]:
            doc.add_paragraph(x, style="List Bullet")
        if "types" in u:
            add_heading(doc, "分类", 2)
            for name, desc in u["types"]:
                body(doc, name, bold=True)
                body(doc, desc)
        if "systems" in u:
            add_heading(doc, "两大体制", 2)
            for name, desc in u["systems"]:
                body(doc, name, bold=True)
                body(doc, desc)
        if "shengqiang" in u:
            add_heading(doc, "四大声腔", 2)
            for x in u["shengqiang"]:
                doc.add_paragraph(x, style="List Bullet")
        if "band" in u:
            add_heading(doc, "乐队编制", 2)
            for x in u["band"]:
                doc.add_paragraph(x, style="List Bullet")
        if "pieces" in u:
            add_heading(doc, "代表曲目", 2)
            for inst, works in u["pieces"]:
                body(doc, f"{inst}：{works}")
        if "form" in u:
            add_heading(doc, "音乐形态", 2)
            for x in u["form"]:
                doc.add_paragraph(x, style="List Bullet")
        add_heading(doc, "教学要点", 2)
        for x in u["points"]:
            doc.add_paragraph(x, style="List Bullet")
        add_heading(doc, "讲解词", 2)
        body(doc, u["script"])

    doc.add_page_break()
    add_heading(doc, "常见问题与考点速查", 1)
    for i, (q, a) in enumerate(FAQ, 1):
        body(doc, f"Q{i}. {q}", bold=True)
        body(doc, a)

    doc.save(os.path.join(OUT, "中国民族民间音乐概论-AI知识库.docx"))

    print("生成完成：")
    for name in sorted(os.listdir(OUT)):
        path = os.path.join(OUT, name)
        print(f"  {name}  {os.path.getsize(path) / 1024:.1f} KB")


if __name__ == "__main__":
    build()
