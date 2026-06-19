// TBICS 2026 TALPer / SRL 4L — 講稿結構化資料
// 來源：__發音講稿_20260619.docx（16 slides 朗讀版）
// 補充：TBICS2026 TALPer 15min 中英對照講稿.md

const SPEECH_DATA = {
  meta: {
    title: "TBICS 2026 · TALPer / SRL 4L 發音練習",
    totalTime: "14:15",
    slideCount: 16,
    version: "2026-06-19"
  },

  slides: [
    // ─── Slide 1 ───
    {
      id: 1,
      title: "Title",
      targetTime: "0:40",
      warning: null,
      segments: [
        {
          id: 1,
          en: "Good morning, everyone.",
          zh: "大家早安。",
          pauseText: "**Good morning,** everyone. //",
          chunks: ["Good morning,", "everyone."],
          keywords: []
        },
        {
          id: 2,
          en: "My name is ZONG EN BAI, from National Taichung University of Education in Taiwan.",
          zh: "我是白宗恩，來自台灣國立台中教育大學。",
          pauseText: "My name is **ZONG EN BAI,** / from National **Taichung** University of Education / in **Taiwan**. //",
          chunks: ["My name is ZONG EN BAI,", "from National Taichung University of Education", "in Taiwan."],
          keywords: [
            { word: "ZONG EN BAI", syllables: "ZONG EN BAI", stress: "全大寫", note: "白宗恩" }
          ]
        },
        {
          id: 3,
          en: "Today I will share our study on an AI learning companion called TALPer.",
          zh: "今天我要分享一個 AI 學習夥伴 TALPer 的研究。",
          pauseText: "Today I will share our study / on an AI learning companion / called **TALPer**. //",
          chunks: ["Today I will share our study", "on an AI learning companion", "called TALPer."],
          keywords: [
            { word: "TALPer", syllables: "TAL-per", stress: "TAL", note: "當一個字唸" }
          ]
        },
        {
          id: 4,
          en: "We integrated it into a learning framework called SRL 4L.",
          zh: "我們把它整合進一個學習架構，叫做 SRL 4L。",
          pauseText: "We integrated it / into a learning framework / called **SRL 4L**. //",
          chunks: ["We integrated it", "into a learning framework", "called SRL 4L."],
          keywords: [
            { word: "SRL", syllables: "S-R-L", stress: "拼字母唸", note: "Self-Regulated Learning" }
          ]
        },
        {
          id: 5,
          en: "And we studied its effects on elementary mathematics learning.",
          zh: "並研究它對國小數學學習的影響。",
          pauseText: "And we studied its effects / on elementary **mathematics** learning. ///",
          chunks: ["And we studied its effects", "on elementary mathematics learning."],
          keywords: [
            { word: "mathematics", syllables: "math-eh-MAT-iks", stress: "MAT", note: "" }
          ]
        }
      ]
    },

    // ─── Slide 2 ───
    {
      id: 2,
      title: "Background",
      targetTime: "1:20",
      warning: null,
      segments: [
        {
          id: 1,
          en: "Let me start with the background.",
          zh: "讓我先說明研究背景。",
          pauseText: "Let me start / with the **background**. //",
          chunks: ["Let me start", "with the background."],
          keywords: []
        },
        {
          id: 2,
          en: "AI learning companions are becoming important in education.",
          zh: "AI 學習夥伴在教育中越來越重要。",
          pauseText: "AI learning companions / are becoming **important** in education. //",
          chunks: ["AI learning companions", "are becoming important in education."],
          keywords: []
        },
        {
          id: 3,
          en: "Intelligent tutoring systems can support different learners.",
          zh: "智慧教學系統可以支援不同的學習者。",
          pauseText: "Intelligent tutoring systems / can support **different** learners. //",
          chunks: ["Intelligent tutoring systems", "can support different learners."],
          keywords: []
        },
        {
          id: 4,
          en: "They do this through feedback, prompts, and learning analytics.",
          zh: "方式是透過回饋、提示，以及學習分析。",
          pauseText: "They do this / through **feedback,** / **prompts,** / and learning **analytics**. //",
          chunks: ["They do this", "through feedback,", "prompts,", "and learning analytics."],
          keywords: [
            { word: "analytics", syllables: "an-ah-LIH-tiks", stress: "LIH", note: "" }
          ]
        },
        {
          id: 5,
          en: "More recently, generative AI works as a digital scaffold.",
          zh: "近年來，生成式 AI 可以作為一種數位鷹架。",
          pauseText: "More recently, / generative AI works / as a digital **scaffold**. //",
          chunks: ["More recently,", "generative AI works", "as a digital scaffold."],
          keywords: [
            { word: "scaffold", syllables: "SKAF-old", stress: "SKAF", note: "c 不發音" }
          ]
        },
        {
          id: 6,
          en: "It gives real-time feedback and step-by-step guidance.",
          zh: "它提供即時回饋與逐步引導。",
          pauseText: "It gives **real-time** feedback / and **step-by-step** guidance. //",
          chunks: ["It gives real-time feedback", "and step-by-step guidance."],
          keywords: []
        },
        {
          id: 7,
          en: "AI guidance may help self-regulated learning.",
          zh: "AI 引導可能幫助自主學習。",
          pauseText: "AI guidance / may **help** self-regulated learning. //",
          chunks: ["AI guidance", "may help self-regulated learning."],
          keywords: []
        },
        {
          id: 8,
          en: "However, too much reliance on AI may reduce learner agency.",
          zh: "然而，過度依賴 AI 可能削弱學生的學習主體性。",
          pauseText: "However, / too much **reliance** on AI / may **reduce** learner agency. //",
          chunks: ["However,", "too much reliance on AI", "may reduce learner agency."],
          keywords: []
        },
        {
          id: 9,
          en: "So one key question remains unclear.",
          zh: "所以有一個關鍵問題仍不清楚。",
          pauseText: "So one key question / remains **unclear**. //",
          chunks: ["So one key question", "remains unclear."],
          keywords: []
        },
        {
          id: 10,
          en: "Do students at different levels use AI in different ways?",
          zh: "不同程度的學生，使用 AI 的方式是否不同？",
          pauseText: "Do students at **different levels** / use AI in **different ways**? //",
          chunks: ["Do students at different levels", "use AI in different ways?"],
          keywords: []
        },
        {
          id: 11,
          en: "This is the research gap we want to address.",
          zh: "這就是我們想要填補的研究缺口。",
          pauseText: "This is the **research gap** / we want to address. ///",
          chunks: ["This is the research gap", "we want to address."],
          keywords: []
        }
      ]
    },

    // ─── Slide 3 ───
    {
      id: 3,
      title: "Scaffold–Dependence Tension",
      targetTime: "0:50",
      warning: null,
      segments: [
        {
          id: 1,
          en: "This slide shows the scaffold and dependence tension.",
          zh: "這張投影片呈現「鷹架與依賴」的張力。",
          pauseText: "This slide shows / the **scaffold** and **dependence** tension. //",
          chunks: ["This slide shows", "the scaffold and dependence tension."],
          keywords: [
            { word: "scaffold", syllables: "SKAF-old", stress: "SKAF", note: "c 不發音" }
          ]
        },
        {
          id: 2,
          en: "On one side, AI can be a scaffold.",
          zh: "一方面，AI 可以是鷹架。",
          pauseText: "On one side, / AI can be a **scaffold**. //",
          chunks: ["On one side,", "AI can be a scaffold."],
          keywords: []
        },
        {
          id: 3,
          en: "It gives feedback, guidance, and metacognitive prompts.",
          zh: "它提供回饋、引導，以及後設認知提示。",
          pauseText: "It gives **feedback,** / **guidance,** / and metacognitive **prompts**. //",
          chunks: ["It gives feedback,", "guidance,", "and metacognitive prompts."],
          keywords: [
            { word: "metacognitive", syllables: "meh-tah-cog-NIH-tiv", stress: "NIH", note: "" }
          ]
        },
        {
          id: 4,
          en: "On the other side, AI can cause dependence.",
          zh: "另一方面，AI 也可能造成依賴。",
          pauseText: "On the other side, / AI can cause **dependence**. //",
          chunks: ["On the other side,", "AI can cause dependence."],
          keywords: []
        },
        {
          id: 5,
          en: "Students may just look for answers, without thinking.",
          zh: "學生可能只是尋找答案，而不思考。",
          pauseText: "Students may just / look for **answers,** / without **thinking**. //",
          chunks: ["Students may just", "look for answers,", "without thinking."],
          keywords: []
        },
        {
          id: 6,
          en: "So the key question is simple.",
          zh: "所以關鍵問題很簡單。",
          pauseText: "So the key question / is **simple**. //",
          chunks: ["So the key question", "is simple."],
          keywords: []
        },
        {
          id: 7,
          en: "Does this tension look different for high and low achievers?",
          zh: "這個張力，對高成就與低成就學生是否不同？",
          pauseText: "Does this tension look **different** / for **high** and **low** achievers? ///",
          chunks: ["Does this tension look different", "for high and low achievers?"],
          keywords: []
        }
      ]
    },

    // ─── Slide 4 ───
    {
      id: 4,
      title: "SRL 4L and Zimmerman",
      targetTime: "1:00",
      warning: null,
      segments: [
        {
          id: 1, en: "Our study is based on two frameworks.", zh: "本研究以兩個架構為基礎。",
          pauseText: "Our study is based / on **two** frameworks. //",
          chunks: ["Our study is based", "on two frameworks."], keywords: []
        },
        {
          id: 2, en: "The first is Zimmerman's SRL cycle.", zh: "第一個是 Zimmerman 的自主學習循環。",
          pauseText: "The first is / **Zimmerman's** SRL cycle. //",
          chunks: ["The first is", "Zimmerman's SRL cycle."],
          keywords: [{ word: "Zimmerman", syllables: "ZIM-er-man", stress: "ZIM", note: "z 發音，不是 ts" }]
        },
        {
          id: 3, en: "It has three phases.", zh: "它包含三個階段。",
          pauseText: "It has **three** phases. //",
          chunks: ["It has three phases."], keywords: []
        },
        {
          id: 4, en: "Forethought, performance, and self-reflection.", zh: "前思、表現，以及自我反思。",
          pauseText: "**Forethought,** / **performance,** / and **self-reflection**. //",
          chunks: ["Forethought,", "performance,", "and self-reflection."], keywords: []
        },
        {
          id: 5, en: "The second is the SRL 4L framework, proposed by Ho.", zh: "第二個是由 Ho 所提出的 SRL 4L 架構。",
          pauseText: "The second is the **SRL 4L** framework, / proposed by **Ho**. //",
          chunks: ["The second is the SRL 4L framework,", "proposed by Ho."], keywords: []
        },
        {
          id: 6, en: "It has four phases.", zh: "它包含四個階段。",
          pauseText: "It has **four** phases. //",
          chunks: ["It has four phases."], keywords: []
        },
        {
          id: 7, en: "Self-learning, co-learning, mutual learning, and teacher-guided learning.", zh: "自學、共學、互學，以及導學。",
          pauseText: "**Self-learning,** / **co-learning,** / **mutual** learning, / and **teacher-guided** learning. //",
          chunks: ["Self-learning,", "co-learning,", "mutual learning,", "and teacher-guided learning."], keywords: []
        },
        {
          id: 8, en: "These four phases match Zimmerman's cycle well.", zh: "這四個階段與 Zimmerman 的循環對應良好。",
          pauseText: "These four phases / match Zimmerman's cycle **well**. //",
          chunks: ["These four phases", "match Zimmerman's cycle well."], keywords: []
        },
        {
          id: 9, en: "This mapping guided our coding scheme and our E-N-A design.", zh: "這個對應引導了我們的編碼架構與 ENA 設計。",
          pauseText: "This mapping guided / our **coding** scheme / and our **E-N-A** design. ///",
          chunks: ["This mapping guided", "our coding scheme", "and our E-N-A design."],
          keywords: [{ word: "ENA", syllables: "E-N-A", stress: "拼字母唸", note: "Epistemic Network Analysis" }]
        }
      ]
    },

    // ─── Slide 5 ───
    {
      id: 5,
      title: "TALP Platform",
      targetTime: "0:45",
      warning: null,
      segments: [
        {
          id: 1, en: "Now let me introduce our platform.", zh: "現在讓我介紹我們的平台。",
          pauseText: "Now let me introduce / our **platform**. //",
          chunks: ["Now let me introduce", "our platform."], keywords: []
        },
        {
          id: 2, en: "It is the Taiwan Adaptive Learning Platform, or TALP.", zh: "它是台灣適性學習平台，簡稱 TALP。",
          pauseText: "It is the **Taiwan Adaptive Learning Platform,** / or **TALP**. //",
          chunks: ["It is the Taiwan Adaptive Learning Platform,", "or TALP."],
          keywords: [{ word: "TALP", syllables: "T-A-L-P", stress: "拼字母唸", note: "台灣適性學習平台" }]
        },
        {
          id: 3, en: "Taiwan's Ministry of Education and our university built it since Twenty-seventeen.", zh: "台灣教育部與本校自 2017 年起共同建置。",
          pauseText: "Taiwan's Ministry of Education / and our university / built it since **Twenty-seventeen**. //",
          chunks: ["Taiwan's Ministry of Education", "and our university", "built it since Twenty-seventeen."], keywords: []
        },
        {
          id: 4, en: "As of June twenty-twenty-six, it serves about four million student accounts.", zh: "截至 2026 年 6 月，約有四百萬個學生帳號。",
          pauseText: "As of June twenty-twenty-six, / it serves / about **four million** student accounts. //",
          chunks: ["As of June twenty-twenty-six,", "it serves", "about four million student accounts."], keywords: []
        },
        {
          id: 5, en: "It also serves two hundred twenty thousand teachers and over four thousand schools.", zh: "也服務 22 萬名教師，以及超過四千所學校。",
          pauseText: "It also serves / **two hundred twenty thousand** teachers / and over **four thousand** schools. //",
          chunks: ["It also serves", "two hundred twenty thousand teachers", "and over four thousand schools."], keywords: []
        },
        {
          id: 6, en: "This gives us a strong base for our study.", zh: "這為我們的研究提供了堅實的基礎。",
          pauseText: "This gives us / a **strong base** for our study. ///",
          chunks: ["This gives us", "a strong base for our study."], keywords: []
        }
      ]
    },

    // ─── Slide 6 ───
    {
      id: 6,
      title: "TALPer",
      targetTime: "0:50",
      warning: null,
      segments: [
        {
          id: 1, en: "On top of TALP, we built TALPer.", zh: "在 TALP 之上，我們建置了 TALPer。",
          pauseText: "On top of TALP, / we built **TALPer**. //",
          chunks: ["On top of TALP,", "we built TALPer."], keywords: []
        },
        {
          id: 2, en: "TALPer is our AI learning companion.", zh: "TALPer 是我們的 AI 學習夥伴。",
          pauseText: "TALPer is / our AI learning **companion**. //",
          chunks: ["TALPer is", "our AI learning companion."], keywords: []
        },
        {
          id: 3, en: "It is powered by ChatGPT and Gemini.", zh: "它以 ChatGPT 與 Gemini 為基礎。",
          pauseText: "It is powered by / **ChatGPT** and **Gemini**. //",
          chunks: ["It is powered by", "ChatGPT and Gemini."],
          keywords: [{ word: "Gemini", syllables: "JEM-ih-nee", stress: "JEM", note: "" }]
        },
        {
          id: 4, en: "It has an AI tutor for students.", zh: "它有給學生使用的 AI 家教。",
          pauseText: "It has an AI **tutor** / for students. //",
          chunks: ["It has an AI tutor", "for students."], keywords: []
        },
        {
          id: 5, en: "And an AI assistant for teachers.", zh: "也有給教師使用的 AI 助理。",
          pauseText: "And an AI **assistant** / for teachers. //",
          chunks: ["And an AI assistant", "for teachers."], keywords: []
        },
        {
          id: 6, en: "TALPer went nationwide in September 2024.", zh: "TALPer 於 2024 年 9 月全國上線。",
          pauseText: "TALPer went **nationwide** / in September 2024. //",
          chunks: ["TALPer went nationwide", "in September 2024."], keywords: []
        },
        {
          id: 7, en: "It has reached about seven hundred thousand users.", zh: "目前已觸及約 70 萬名使用者。",
          pauseText: "It has reached / about **seven hundred thousand** users. ///",
          chunks: ["It has reached", "about seven hundred thousand users."], keywords: []
        }
      ]
    },

    // ─── Slide 7 ───
    {
      id: 7,
      title: "Research Questions",
      targetTime: "0:40",
      warning: null,
      segments: [
        {
          id: 1, en: "Our study has three research questions.", zh: "本研究有三個研究問題。",
          pauseText: "Our study has / **three** research questions. //",
          chunks: ["Our study has", "three research questions."], keywords: []
        },
        {
          id: 2, en: "First, does TALPer improve learning outcomes, compared with SRL 4L alone?", zh: "第一，與單純 SRL 4L 相比，TALPer 是否提升學習成效？",
          pauseText: "**First,** / does TALPer **improve** learning outcomes, / compared with SRL 4L **alone**? //",
          chunks: ["First,", "does TALPer improve learning outcomes,", "compared with SRL 4L alone?"], keywords: []
        },
        {
          id: 3, en: "Second, do high and low achievers use SRL 4L differently?", zh: "第二，高成就與低成就學生使用 SRL 4L 的方式是否不同？",
          pauseText: "**Second,** / do high and low achievers / use SRL 4L **differently**? //",
          chunks: ["Second,", "do high and low achievers", "use SRL 4L differently?"], keywords: []
        },
        {
          id: 4, en: "Third, what do the ENA maps tell us about their network structures?", zh: "第三，ENA 圖譜在他們的網絡結構上告訴我們什麼？",
          pauseText: "**Third,** / what do the **ENA maps** tell us / about their network structures? ///",
          chunks: ["Third,", "what do the ENA maps tell us", "about their network structures?"], keywords: []
        }
      ]
    },

    // ─── Slide 8 ───
    {
      id: 8,
      title: "Pedagogical Framework",
      targetTime: "1:10",
      warning: null,
      segments: [
        {
          id: 1, en: "Let me explain how we put TALPer into the SRL 4L framework.", zh: "讓我說明我們如何把 TALPer 放進 SRL 4L 架構。",
          pauseText: "Let me explain / how we put TALPer / into the SRL 4L framework. //",
          chunks: ["Let me explain", "how we put TALPer", "into the SRL 4L framework."], keywords: []
        },
        {
          id: 2, en: "The process has three parts.", zh: "整個歷程分為三部分。",
          pauseText: "The process has / **three** parts. //",
          chunks: ["The process has", "three parts."], keywords: []
        },
        {
          id: 3, en: "Pre class, In class, and Post class.", zh: "課前、課中，以及課後。",
          pauseText: "**Pre** class, / **In** class, / and **Post** class. //",
          chunks: ["Pre class,", "In class,", "and Post class."], keywords: []
        },
        {
          id: 4, en: "Pre class, students watch videos and talk with TALPer.", zh: "課前，學生觀看影片並與 TALPer 對話。",
          pauseText: "Pre class, / students watch **videos** / and talk with **TALPer**. //",
          chunks: ["Pre class,", "students watch videos", "and talk with TALPer."], keywords: []
        },
        {
          id: 5, en: "This sparks motivation, and introduces basic concepts.", zh: "這能引發動機，並介紹基本概念。",
          pauseText: "This sparks **motivation,** / and introduces **basic concepts**. //",
          chunks: ["This sparks motivation,", "and introduces basic concepts."], keywords: []
        },
        {
          id: 6, en: "In class, the four phases happen in order.", zh: "課中，四個階段依序進行。",
          pauseText: "In class, / the four phases / happen **in order**. //",
          chunks: ["In class,", "the four phases", "happen in order."], keywords: []
        },
        {
          id: 7, en: "Self, co, mutual, and teacher-guided learning.", zh: "自學、共學、互學，以及導學。",
          pauseText: "**Self,** / **co,** / **mutual,** / and **teacher-guided** learning. //",
          chunks: ["Self,", "co,", "mutual,", "and teacher-guided learning."], keywords: []
        },
        {
          id: 8, en: "TALPer helps students check their data and reasoning.", zh: "TALPer 幫助學生檢查資料與推理。",
          pauseText: "TALPer helps students / **check** their data / and reasoning. //",
          chunks: ["TALPer helps students", "check their data", "and reasoning."], keywords: []
        },
        {
          id: 9, en: "Teachers also use TALPer logs to guide their teaching.", zh: "教師也利用 TALPer 紀錄來引導教學。",
          pauseText: "Teachers also use / TALPer **logs** / to guide their teaching. //",
          chunks: ["Teachers also use", "TALPer logs", "to guide their teaching."], keywords: []
        },
        {
          id: 10, en: "Post class, students do workbook exercises for review.", zh: "課後，學生完成習作練習作為複習。",
          pauseText: "Post class, / students do **workbook** exercises / for review. //",
          chunks: ["Post class,", "students do workbook exercises", "for review."], keywords: []
        },
        {
          id: 11, en: "So TALPer is not an add-on. It is part of the cycle.", zh: "所以 TALPer 不是附加工具，而是循環的一部分。",
          pauseText: "So TALPer is **not** an add-on. // It is **part** of the cycle. ///",
          chunks: ["So TALPer is not an add-on.", "It is part of the cycle."], keywords: []
        }
      ]
    },

    // ─── Slide 9 ───
    {
      id: 9,
      title: "Design and Participants",
      targetTime: "1:00",
      warning: null,
      segments: [
        {
          id: 1, en: "Now let me explain our research design.", zh: "現在讓我說明研究設計。",
          pauseText: "Now let me explain / our **research design**. //",
          chunks: ["Now let me explain", "our research design."], keywords: []
        },
        {
          id: 2, en: "We had 44 fifth-grade students from a public school in Taiwan.", zh: "我們有 44 名來自台灣公立國小的五年級學生。",
          pauseText: "We had **44** fifth-grade students / from a public school in Taiwan. //",
          chunks: ["We had 44 fifth-grade students", "from a public school in Taiwan."], keywords: []
        },
        {
          id: 3, en: "They studied ratios and percentages.", zh: "他們學習比率與百分率。",
          pauseText: "They studied / **ratios** and **percentages**. //",
          chunks: ["They studied", "ratios and percentages."], keywords: []
        },
        {
          id: 4, en: "The course had five lessons over two weeks.", zh: "課程共五節課，歷時兩週。",
          pauseText: "The course had / **five** lessons / over **two** weeks. //",
          chunks: ["The course had", "five lessons", "over two weeks."], keywords: []
        },
        {
          id: 5, en: "There were two groups.", zh: "共有兩組。",
          pauseText: "There were / **two** groups. //",
          chunks: ["There were", "two groups."], keywords: []
        },
        {
          id: 6, en: "The experimental group had twenty-one students, with TALPer support.", zh: "實驗組有 21 名學生，使用 TALPer 支持。",
          pauseText: "The **experimental** group / had **twenty-one** students, / with TALPer support. //",
          chunks: ["The experimental group", "had twenty-one students,", "with TALPer support."], keywords: []
        },
        {
          id: 7, en: "The control group had twenty-three students, without TALPer.", zh: "控制組有 23 名學生，沒有使用 TALPer。",
          pauseText: "The **control** group / had **twenty-three** students, / without TALPer. //",
          chunks: ["The control group", "had twenty-three students,", "without TALPer."], keywords: []
        },
        {
          id: 8, en: "The two groups had no significant difference in pre-test scores.", zh: "兩組在前測分數上沒有顯著差異。",
          pauseText: "The two groups / had **no significant difference** / in pre-test scores. //",
          chunks: ["The two groups", "had no significant difference", "in pre-test scores."], keywords: []
        },
        {
          id: 9, en: "So we can treat TALPer as the main treatment.", zh: "所以我們可以把 TALPer 視為主要的實驗處理。",
          pauseText: "So we can treat TALPer / as the **main treatment**. ///",
          chunks: ["So we can treat TALPer", "as the main treatment."], keywords: []
        }
      ]
    },

    // ─── Slide 10 ───
    {
      id: 10,
      title: "Coding and ENA",
      targetTime: "1:10",
      warning: null,
      segments: [
        {
          id: 1, en: "To study the learning process, we built a coding framework.", zh: "為了研究學習歷程，我們建立了一套編碼架構。",
          pauseText: "To study the learning process, / we built a **coding framework**. //",
          chunks: ["To study the learning process,", "we built a coding framework."], keywords: []
        },
        {
          id: 2, en: "It has two main parts.", zh: "它有兩個主要部分。",
          pauseText: "It has / **two** main parts. //",
          chunks: ["It has", "two main parts."], keywords: []
        },
        {
          id: 3, en: "Metacognition and cognition.", zh: "後設認知與認知。",
          pauseText: "**Metacognition** / and **cognition**. //",
          chunks: ["Metacognition", "and cognition."],
          keywords: [{ word: "metacognition", syllables: "meh-tah-cog-NIH-shun", stress: "NIH", note: "後設認知" }]
        },
        {
          id: 4, en: "For metacognition, we coded four behaviors.", zh: "在後設認知方面，我們編碼四種行為。",
          pauseText: "For metacognition, / we coded **four** behaviors. //",
          chunks: ["For metacognition,", "we coded four behaviors."], keywords: []
        },
        {
          id: 5, en: "Setting Goals, Selecting Strategies, monitoring, and reflection.", zh: "目標設定、策略選擇、監控，以及反思。",
          pauseText: "**Setting Goals,** / **Selecting Strategies,** / **monitoring,** / and **reflection**. //",
          chunks: ["Setting Goals,", "Selecting Strategies,", "monitoring,", "and reflection."], keywords: []
        },
        {
          id: 6, en: "For cognition, we coded two types.", zh: "在認知方面，我們編碼兩種類型。",
          pauseText: "For cognition, / we coded **two** types. //",
          chunks: ["For cognition,", "we coded two types."], keywords: []
        },
        {
          id: 7, en: "Conceptual understanding and procedural knowledge.", zh: "概念理解與程序知識。",
          pauseText: "**Conceptual** understanding / and **procedural** knowledge. //",
          chunks: ["Conceptual understanding", "and procedural knowledge."],
          keywords: [{ word: "procedural", syllables: "proh-SEE-jur-al", stress: "SEE", note: "" }]
        },
        {
          id: 8, en: "Then we used E-N-A.", zh: "接著我們使用知識網絡分析，簡稱 ENA。",
          pauseText: "Then we used / **E-N-A**. //",
          chunks: ["Then we used", "E-N-A."], keywords: []
        },
        {
          id: 9, en: "E-N-A does more than count behaviors.", zh: "ENA 不只是計算行為次數。",
          pauseText: "E-N-A does **more** / than count behaviors. //",
          chunks: ["E-N-A does more", "than count behaviors."], keywords: []
        },
        {
          id: 10, en: "It shows how these behaviors connect to each other.", zh: "它呈現這些行為之間如何彼此連結。",
          pauseText: "It shows / **how** these behaviors / **connect** to each other. //",
          chunks: ["It shows", "how these behaviors", "connect to each other."], keywords: []
        },
        {
          id: 11, en: "The X-axis shows cognitive tendencies.", zh: "X 軸代表認知傾向。",
          pauseText: "The **X-axis** / shows cognitive tendencies. //",
          chunks: ["The X-axis", "shows cognitive tendencies."], keywords: []
        },
        {
          id: 12, en: "The Y-axis shows network complexity.", zh: "Y 軸代表網絡複雜度。",
          pauseText: "The **Y-axis** / shows network complexity. ///",
          chunks: ["The Y-axis", "shows network complexity."], keywords: []
        }
      ]
    },

    // ─── Slide 11 ───
    {
      id: 11,
      title: "Result 1: Learning Outcomes",
      targetTime: "1:00",
      warning: "🔴 數字最多的一頁。每個數字前都停一下，可手指投影片。",
      segments: [
        {
          id: 1, en: "Now I will present the results.", zh: "接下來我將說明研究結果。",
          pauseText: "Now I will present / the **results**. //",
          chunks: ["Now I will present", "the results."], keywords: []
        },
        {
          id: 2, en: "For the first question, we ran an ANCOVA.", zh: "針對第一個問題，我們進行了 ANCOVA 分析。",
          pauseText: "For the first question, / we ran an **ANCOVA**. //",
          chunks: ["For the first question,", "we ran an ANCOVA."],
          keywords: [{ word: "ANCOVA", syllables: "an-KOH-vah", stress: "KOH", note: "唸整個字，不拼字母" }]
        },
        {
          id: 3, en: "The adjusted post-test mean was seventy-six point five six for the control group.", zh: "控制組的後測調整平均為 76.56。",
          pauseText: "The adjusted post-test mean / was **seventy-six point five six** / for the control group. //",
          chunks: ["The adjusted post-test mean", "was seventy-six point five six", "for the control group."], keywords: []
        },
        {
          id: 4, en: "For the TALPer group, it was eighty-five point four nine.", zh: "TALPer 組則為 85.49。",
          pauseText: "For the TALPer group, / it was **eighty-five point four nine**. //",
          chunks: ["For the TALPer group,", "it was eighty-five point four nine."], keywords: []
        },
        {
          id: 5, en: "The difference was significant.", zh: "這個差異達到顯著。",
          pauseText: "The difference / was **significant**. //",
          chunks: ["The difference", "was significant."], keywords: []
        },
        {
          id: 6, en: "F equals 4.71, p equals point oh three six, and eta squared equals point one one four.", zh: "F 值為 4.71，p 值為 .036，效果量為 .114。",
          pauseText: "F equals **4.71,** / p equals point oh **three six,** / and eta squared equals point **one one four**. //",
          chunks: ["F equals 4.71,", "p equals point oh three six,", "and eta squared equals point one one four."],
          keywords: [{ word: "eta squared", syllables: "AY-ta squared", stress: "AY", note: "η²" }]
        },
        {
          id: 7, en: "Both groups improved from pre-test to post-test.", zh: "兩組從前測到後測都有進步。",
          pauseText: "Both groups **improved** / from pre-test to post-test. //",
          chunks: ["Both groups improved", "from pre-test to post-test."], keywords: []
        },
        {
          id: 8, en: "The control group gained fourteen point four five points.", zh: "控制組進步 14.45 分。",
          pauseText: "The control group / gained **fourteen point four five** points. //",
          chunks: ["The control group", "gained fourteen point four five points."], keywords: []
        },
        {
          id: 9, en: "The TALPer group gained twenty-six point four five points.", zh: "TALPer 組進步 26.45 分。",
          pauseText: "The TALPer group / gained **twenty-six point four five** points. //",
          chunks: ["The TALPer group", "gained twenty-six point four five points."], keywords: []
        },
        {
          id: 10, en: "So TALPer clearly helped learning outcomes.", zh: "所以 TALPer 明顯幫助了學習成效。",
          pauseText: "So TALPer **clearly** helped / learning outcomes. ///",
          chunks: ["So TALPer clearly helped", "learning outcomes."], keywords: []
        }
      ]
    },

    // ─── Slide 12 ───
    {
      id: 12,
      title: "Result 2: Usage Patterns",
      targetTime: "1:10",
      warning: "🔴 全篇最大發音地雷在最後一句。把 t、p、d 三個數字「分三口氣」唸。",
      segments: [
        {
          id: 1, en: "The second result is about usage patterns.", zh: "第二個結果是關於使用模式。",
          pauseText: "The second result / is about **usage patterns**. //",
          chunks: ["The second result", "is about usage patterns."], keywords: []
        },
        {
          id: 2, en: "Here we look at the experimental group only.", zh: "這裡我們只看實驗組。",
          pauseText: "Here we look at / the **experimental group** only. //",
          chunks: ["Here we look at", "the experimental group only."], keywords: []
        },
        {
          id: 3, en: "We compared high achievers and low achievers.", zh: "我們比較了高成就與低成就學生。",
          pauseText: "We compared / **high** achievers / and **low** achievers. //",
          chunks: ["We compared", "high achievers", "and low achievers."], keywords: []
        },
        {
          id: 4, en: "High achievers used TALPer in rich ways.", zh: "高成就學生以豐富的方式使用 TALPer。",
          pauseText: "High achievers / used TALPer / in **rich** ways. //",
          chunks: ["High achievers", "used TALPer", "in rich ways."], keywords: []
        },
        {
          id: 5, en: "They set goals, asked concept questions, and reflected.", zh: "他們設定目標、提出概念問題，並進行反思。",
          pauseText: "They set **goals,** / asked **concept questions,** / and **reflected**. //",
          chunks: ["They set goals,", "asked concept questions,", "and reflected."], keywords: []
        },
        {
          id: 6, en: "They also adjusted their strategies again and again.", zh: "他們也一再地調整策略。",
          pauseText: "They also adjusted / their strategies / **again and again**. //",
          chunks: ["They also adjusted", "their strategies", "again and again."], keywords: []
        },
        {
          id: 7, en: "Low achievers used TALPer in a narrow way.", zh: "低成就學生則以較狹隘的方式使用 TALPer。",
          pauseText: "Low achievers / used TALPer / in a **narrow** way. //",
          chunks: ["Low achievers", "used TALPer", "in a narrow way."], keywords: []
        },
        {
          id: 8, en: "They mostly asked for steps, and looked for answers.", zh: "他們大多詢問步驟並尋找答案。",
          pauseText: "They mostly asked / for **steps,** / and looked for **answers**. //",
          chunks: ["They mostly asked", "for steps,", "and looked for answers."], keywords: []
        },
        {
          id: 9, en: "They showed little self-monitoring.", zh: "他們很少自我監控。",
          pauseText: "They showed / **little** self-monitoring. //",
          chunks: ["They showed", "little self-monitoring."], keywords: []
        },
        {
          id: 10, en: "This difference was significant.", zh: "這個差異達到顯著。",
          pauseText: "This difference / was **significant**. //",
          chunks: ["This difference", "was significant."], keywords: []
        },
        {
          id: 11, en: "t equals 4.05, p less than point oh oh one, and Cohen's d equals 1.83.", zh: "t 值為 4.05，p 小於 .001，Cohen's d 為 1.83。",
          pauseText: "t equals **4.05,** // p less than point oh oh **one,** // and Cohen's d equals **1.83**. //",
          chunks: ["t equals 4.05,", "p less than point oh oh one,", "and Cohen's d equals 1.83."],
          keywords: [{ word: "Cohen's d", syllables: "KOH-enz dee", stress: "KOH", note: "" }]
        },
        {
          id: 12, en: "So AI does not work the same way for all students.", zh: "所以 AI 對所有學生的作用並不相同。",
          pauseText: "So AI does **not** work / the same way / for **all** students. ///",
          chunks: ["So AI does not work", "the same way", "for all students."], keywords: []
        }
      ]
    },

    // ─── Slide 13 ───
    {
      id: 13,
      title: "Result 3: ENA Networks",
      targetTime: "1:00",
      warning: null,
      segments: [
        {
          id: 1, en: "The third result comes from the ENA maps.", zh: "第三個結果來自 ENA 圖譜。",
          pauseText: "The third result / comes from / the **ENA maps**. //",
          chunks: ["The third result", "comes from", "the ENA maps."], keywords: []
        },
        {
          id: 2, en: "For high achievers, the network was integrated.", zh: "對高成就學生，網絡是整合的。",
          pauseText: "For high achievers, / the network was **integrated**. //",
          chunks: ["For high achievers,", "the network was integrated."], keywords: []
        },
        {
          id: 3, en: "Their behaviors connected in many directions.", zh: "他們的行為以多種方向連結。",
          pauseText: "Their behaviors / connected / in **many directions**. //",
          chunks: ["Their behaviors", "connected", "in many directions."], keywords: []
        },
        {
          id: 4, en: "Questions, monitoring, and reflection were linked together.", zh: "提問、監控與反思彼此連結。",
          pauseText: "**Questions,** / **monitoring,** / and **reflection** / were linked **together**. //",
          chunks: ["Questions,", "monitoring,", "and reflection", "were linked together."], keywords: []
        },
        {
          id: 5, en: "So they used AI as part of a full learning cycle.", zh: "所以他們把 AI 用在完整的學習循環中。",
          pauseText: "So they used AI / as part of / a **full** learning cycle. //",
          chunks: ["So they used AI", "as part of", "a full learning cycle."], keywords: []
        },
        {
          id: 6, en: "For low achievers, the network was fragmented.", zh: "對低成就學生，網絡是片段的。",
          pauseText: "For low achievers, / the network was **fragmented**. //",
          chunks: ["For low achievers,", "the network was fragmented."], keywords: []
        },
        {
          id: 7, en: "Their pattern was simple. Ask, then execute.", zh: "他們的模式很簡單。提問，然後執行。",
          pauseText: "Their pattern was **simple**. // **Ask,** / then **execute**. //",
          chunks: ["Their pattern was simple.", "Ask,", "then execute."], keywords: []
        },
        {
          id: 8, en: "They asked TALPer what to do, and just did it.", zh: "他們問 TALPer 該做什麼，然後就直接做。",
          pauseText: "They asked TALPer / **what to do,** / and just **did** it. //",
          chunks: ["They asked TALPer", "what to do,", "and just did it."], keywords: []
        },
        {
          id: 9, en: "They showed few links to monitoring and reflection.", zh: "他們很少連結到監控與反思。",
          pauseText: "They showed / **few links** / to monitoring and reflection. //",
          chunks: ["They showed", "few links", "to monitoring and reflection."], keywords: []
        },
        {
          id: 10, en: "So the same AI led to very different processes.", zh: "所以同一個 AI 帶來非常不同的歷程。",
          pauseText: "So the **same** AI / led to **very different** processes. ///",
          chunks: ["So the same AI", "led to very different processes."], keywords: []
        }
      ]
    },

    // ─── Slide 14 ───
    {
      id: 14,
      title: "Discussion: Findings in Relation to Prior Literature",
      targetTime: "1:25",
      warning: null,
      segments: [
        {
          id: 1, en: "In this discussion, we connect our findings to existing research.", zh: "在這段討論中，我們將研究結果與現有文獻做連結。",
          pauseText: "In this discussion, / we connect our findings / to existing research. //",
          chunks: ["In this discussion,", "we connect our findings", "to existing research."], keywords: []
        },
        {
          id: 2, en: "Prior studies show that generative AI can support self-regulated learning — through feedback, prompts, and scaffolds for reflection.", zh: "過去研究指出，生成式 AI 可以支持自主學習——透過回饋、提示，以及反思的學習鷹架。",
          pauseText: "Prior studies show / that generative AI / can support self-regulated learning — // through feedback, prompts, / and scaffolds for reflection. //",
          chunks: ["Prior studies show", "that generative AI", "can support self-regulated learning —", "through feedback, prompts,", "and scaffolds for reflection."], keywords: []
        },
        {
          id: 3, en: "But researchers also warn: passive reliance on AI can weaken learner agency and reduce critical thinking.", zh: "但研究者也提醒：被動依賴 AI，可能削弱學習主體性，並降低批判思考能力。",
          pauseText: "But researchers also warn: / passive reliance on AI / can weaken learner agency / and reduce critical thinking. //",
          chunks: ["But researchers also warn:", "passive reliance on AI", "can weaken learner agency", "and reduce critical thinking."], keywords: []
        },
        {
          id: 4, en: "Our study adds two key points.", zh: "我們的研究補充了兩個重點。",
          pauseText: "Our study adds two key points. //",
          chunks: ["Our study adds two key points."], keywords: []
        },
        {
          id: 5, en: "First, TALPer embedded in the SRL 4L framework significantly improved math learning outcomes.", zh: "第一，將 TALPer 整合進 SRL 4L 架構後，學生的數學學習成效顯著提升。",
          pauseText: "First, / TALPer embedded in the SRL 4L framework / significantly improved math learning outcomes. //",
          chunks: ["First,", "TALPer embedded in the SRL 4L framework", "significantly improved math learning outcomes."], keywords: []
        },
        {
          id: 6, en: "This confirms that AI works best within a structured teaching design.", zh: "這說明 AI 在結構化教學設計中，效果最為明顯。",
          pauseText: "This confirms that AI works best / within a structured teaching design. //",
          chunks: ["This confirms that AI works best", "within a structured teaching design."], keywords: []
        },
        {
          id: 7, en: "Second, not all students benefited equally.", zh: "第二，並非所有學生都同樣受益。",
          pauseText: "Second, / not all students benefited equally. //",
          chunks: ["Second,", "not all students benefited equally."], keywords: []
        },
        {
          id: 8, en: "Those with stronger self-regulation used TALPer to monitor and reflect.", zh: "自主學習意識較強的學生，會運用 TALPer 進行監控與反思。",
          pauseText: "Those with stronger self-regulation / used TALPer to monitor and reflect. //",
          chunks: ["Those with stronger self-regulation", "used TALPer to monitor and reflect."], keywords: []
        },
        {
          id: 9, en: "Those with weaker awareness mainly looked for procedures and answers.", zh: "意識較弱的學生，則傾向尋找步驟與答案。",
          pauseText: "Those with weaker awareness / mainly looked for procedures and answers. //",
          chunks: ["Those with weaker awareness", "mainly looked for procedures and answers."], keywords: []
        },
        {
          id: 10, en: "The takeaway is simple: AI can support learning — but only when learners actively regulate how they engage with it.", zh: "核心訊息很簡單：AI 能支持學習——但前提是學習者主動調節自己與 AI 的互動方式。",
          pauseText: "The takeaway is simple: / AI can support learning — // but only when learners actively regulate / how they engage with it. ///",
          chunks: ["The takeaway is simple:", "AI can support learning —", "but only when learners actively regulate", "how they engage with it."],
          keywords: [{ word: "regulatory", syllables: "REG-yuh-lah-tor-ee", stress: "REG", note: "" }]
        }
      ]
    },

    // ─── Slide 15 ───
    {
      id: 15,
      title: "Discussion: ENA, Learning Pathways, and Cognitive Network Structures",
      targetTime: "1:25",
      warning: null,
      segments: [
        {
          id: 1, en: "This slide focuses on what our study reveals about the learning process.", zh: "這張投影片聚焦於本研究在學習歷程上所揭示的發現。",
          pauseText: "This slide focuses / on what our study reveals / about the learning process. //",
          chunks: ["This slide focuses", "on what our study reveals", "about the learning process."], keywords: []
        },
        {
          id: 2, en: "Prior ENA research shows that meaningful learning lives in the connections among cognitive processes — not in isolated behaviors.", zh: "過去 ENA 研究指出，有意義的學習存在於認知歷程之間的連結，而非單一孤立的行為。",
          pauseText: "Prior ENA research shows / that meaningful learning / lives in the connections / among cognitive processes — / not in isolated behaviors. //",
          chunks: ["Prior ENA research shows", "that meaningful learning", "lives in the connections", "among cognitive processes —", "not in isolated behaviors."],
          keywords: [{ word: "Epistemic", syllables: "eh-pih-STEE-mik", stress: "STEE", note: "重音在第三音節" }]
        },
        {
          id: 3, en: "Building on this, we used ENA to examine how students engaged with TALPer during AI-supported learning.", zh: "基於此觀點，我們使用 ENA 來檢視學生在 AI 支持的學習中，如何與 TALPer 互動。",
          pauseText: "Building on this, / we used ENA / to examine how students engaged with TALPer / during AI-supported learning. //",
          chunks: ["Building on this,", "we used ENA", "to examine how students engaged with TALPer", "during AI-supported learning."], keywords: []
        },
        {
          id: 4, en: "The results showed that high- and low-achieving students followed very different pathways.", zh: "結果顯示，高成就與低成就學生呈現出截然不同的學習路徑。",
          pauseText: "The results showed / that high- and low-achieving students / followed very different pathways. //",
          chunks: ["The results showed", "that high- and low-achieving students", "followed very different pathways."], keywords: []
        },
        {
          id: 5, en: "High-achieving students focused on goal setting, conceptual inquiry, monitoring, and reflection.", zh: "高成就學生著重於目標設定、概念探究、監控與反思。",
          pauseText: "High-achieving students / focused on goal setting, / conceptual inquiry, / monitoring, / and reflection. //",
          chunks: ["High-achieving students", "focused on goal setting,", "conceptual inquiry,", "monitoring,", "and reflection."], keywords: []
        },
        {
          id: 6, en: "Low-achieving students focused more on procedural asking and answer seeking, with limited reflection.", zh: "低成就學生則更多聚焦於程序性提問與尋求答案，且反思相當有限。",
          pauseText: "Low-achieving students / focused more on procedural asking / and answer seeking, / with limited reflection. //",
          chunks: ["Low-achieving students", "focused more on procedural asking", "and answer seeking,", "with limited reflection."], keywords: []
        },
        {
          id: 7, en: "ENA also revealed distinct cognitive network structures between the two groups.", zh: "ENA 也揭示了兩組學生之間不同的認知網絡結構。",
          pauseText: "ENA also revealed / distinct cognitive network structures / between the two groups. //",
          chunks: ["ENA also revealed", "distinct cognitive network structures", "between the two groups."], keywords: []
        },
        {
          id: 8, en: "High-achievers showed integrated, multidirectional, and densely connected networks.", zh: "高成就學生呈現出整合、多方向，且連結密集的網絡。",
          pauseText: "High-achievers showed / integrated, multidirectional, / and densely connected networks. //",
          chunks: ["High-achievers showed", "integrated, multidirectional,", "and densely connected networks."],
          keywords: [{ word: "multidirectional", syllables: "mul-tee-dih-REK-shun-al", stress: "REK", note: "可說 many directions 替代" }]
        },
        {
          id: 9, en: "Low-achievers showed fragmented, procedural, and less reflective networks.", zh: "低成就學生則呈現較片段、程序導向，且反思性較低的網絡。",
          pauseText: "Low-achievers showed / fragmented, procedural, / and less reflective networks. //",
          chunks: ["Low-achievers showed", "fragmented, procedural,", "and less reflective networks."], keywords: []
        },
        {
          id: 10, en: "In short, ENA helped us see not just whether AI-supported learning differed — but how those differences are structurally organized.", zh: "簡而言之，ENA 幫助我們看見的，不只是 AI 支持的學習是否有所不同，更是這些差異如何在結構上被組織起來的。",
          pauseText: "In short, / ENA helped us see / not just whether AI-supported learning differed — / but how those differences / are structurally organized. ///",
          chunks: ["In short,", "ENA helped us see", "not just whether AI-supported learning differed —", "but how those differences", "are structurally organized."], keywords: []
        }
      ]
    },

    // ─── Slide 16 ───
    {
      id: 16,
      title: "Thank You",
      targetTime: "0:30",
      warning: null,
      segments: [
        {
          id: 1, en: "This brings me to the end.", zh: "我的報告到這裡結束。",
          pauseText: "This brings me / to the **end**. //",
          chunks: ["This brings me", "to the end."], keywords: []
        },
        {
          id: 2, en: "Thank you very much for your attention.", zh: "非常感謝各位的聆聽。",
          pauseText: "**Thank you** very much / for your **attention**. //",
          chunks: ["Thank you very much", "for your attention."], keywords: []
        }
      ]
    }
  ],

  // ─── 發音速查表 ───
  pronunciationGuide: {
    properNouns: [
      { word: "ZONG EN BAI", pronunciation: "ZONG EN BAI", note: "白宗恩" },
      { word: "Zimmerman", pronunciation: "ZIM-er-man", note: "z 發音，不是 ts" },
      { word: "Epistemic", pronunciation: "eh-pih-STEE-mik", note: "重音在第三音節" },
      { word: "metacognition", pronunciation: "meh-tah-cog-NIH-shun", note: "重音在 NIH" },
      { word: "analytics", pronunciation: "an-ah-LIH-tiks", note: "重音在 LIH" },
      { word: "scaffold", pronunciation: "SKAF-old", note: "c 不發音" },
      { word: "procedural", pronunciation: "proh-SEE-jur-al", note: "重音在 SEE" },
      { word: "regulatory", pronunciation: "REG-yuh-lah-tor-ee", note: "重音在 REG" },
      { word: "iterative", pronunciation: "IH-ter-ah-tiv", note: "重音在 IH" },
      { word: "ANCOVA", pronunciation: "an-KOH-vah", note: "唸整個字，不拼字母" },
      { word: "ENA", pronunciation: "E-N-A", note: "拼字母唸" },
      { word: "TALP", pronunciation: "T-A-L-P", note: "拼字母唸" },
      { word: "TALPer", pronunciation: "TAL-per", note: "當一個字唸" },
      { word: "Gemini", pronunciation: "JEM-ih-nee", note: "重音在 JEM" },
      { word: "SRL", pronunciation: "S-R-L", note: "拼字母唸" },
      { word: "Cohen's d", pronunciation: "KOH-enz dee", note: "Cohen 重音在 KOH" }
    ],
    statistics: [
      { symbol: "η² (eta squared)", pronunciation: "AY-ta squared" },
      { symbol: "p = .036", pronunciation: "p equals point oh three six" },
      { symbol: "p < .001", pronunciation: "p less than point oh oh one" },
      { symbol: "η² = .114", pronunciation: "eta squared equals point one one four" },
      { symbol: "F(1,41) = 4.71", pronunciation: "F one forty-one equals four point seven one" },
      { symbol: "t(12.07) = 4.05", pronunciation: "t twelve point oh seven equals four point oh five" },
      { symbol: "Cohen's d = 1.83", pronunciation: "Cohen's d equals one point eight three" }
    ],
    trickyPhrases: [
      { phrase: "self-regulated learning", pronunciation: "self-REG-yuh-lay-ted LEARN-ing" },
      { phrase: "learner agency", pronunciation: "LEARN-er AY-jen-see" },
      { phrase: "real-time feedback", pronunciation: "REEL-time FEED-back" },
      { phrase: "co-occurrence", pronunciation: "koh-ah-KUR-rence" },
      { phrase: "multidirectional", pronunciation: "mul-tee-dih-REK-shun-al", backup: "many directions" },
      { phrase: "plausibility", pronunciation: "plaw-zih-BIL-ih-tee", backup: "reasonableness" }
    ],
    backupWords: [
      { original: "regulatory awareness", backup: "awareness of how to learn" },
      { original: "metacognitive prompts", backup: "prompts to think about thinking" },
      { original: "fragmented network", backup: "broken / disconnected pattern" },
      { original: "integrated network", backup: "connected pattern" },
      { original: "forethought", backup: "planning phase" },
      { original: "epistemic network", backup: "knowledge connection map" }
    ]
  },

  // ─── Q&A 小抄 ───
  qaCheatSheet: [
    {
      id: 1,
      question: "樣本只有 44 人，結果能推論嗎？",
      answers: [
        { en: "This is a pilot study with a small sample.", zh: "這是一個小樣本的試驗性研究。" },
        { en: "The effect size was medium to large, which suggests the findings are meaningful.", zh: "效果量達中到大，顯示結果具有實質意義。" },
        { en: "We plan to replicate this with a larger sample in future work.", zh: "我們計畫在未來研究中以更大樣本進行複製驗證。" }
      ]
    },
    {
      id: 2,
      question: "怎麼定義「高成就」和「低成就」學生？",
      answers: [
        { en: "We used pre-test scores and prior academic records to classify students.", zh: "我們使用前測分數與先前學業紀錄來分類學生。" },
        { en: "The top half were classified as high-achieving, and the bottom half as low-achieving.", zh: "前半段為高成就，後半段為低成就。" },
        { en: "We acknowledge this is a relative classification within this class.", zh: "我們承認這是班級內的相對分類。" }
      ]
    },
    {
      id: 3,
      question: "低成就學生怎麼改善他們使用 AI 的方式？",
      answers: [
        { en: "Teachers can scaffold students' AI use through three strategies.", zh: "教師可以透過三種策略來鷹架學生的 AI 使用。" },
        { en: "First, guided questioning — ask students \"why\" before they use TALPer.", zh: "第一，引導式提問——在使用 TALPer 前先問學生「為什麼」。" },
        { en: "Second, structured reflection — ask students to review their TALPer dialogues.", zh: "第二，結構化反思——請學生回顧他們與 TALPer 的對話。" },
        { en: "Third, modeling — show students examples of good AI-mediated dialogue.", zh: "第三，示範——給學生看有效 AI 對話的範例。" }
      ]
    },
    {
      id: 4,
      question: "TALPer 和一般 ChatGPT 有什麼不同？",
      answers: [
        { en: "TALPer is designed specifically for the classroom context.", zh: "TALPer 是專為課堂情境設計的。" },
        { en: "It is embedded in TALP, which connects to students' learning history and curriculum.", zh: "它嵌入在因材網中，連結學生的學習歷程與課程。" },
        { en: "It also has teacher-facing features, like interaction logs for instructional decisions.", zh: "它也有教師端功能，例如供教學決策使用的互動紀錄。" }
      ]
    },
    {
      id: 5,
      question: "ENA 的信度怎麼確保？",
      answers: [
        { en: "We trained two coders independently and calculated inter-rater reliability.", zh: "我們訓練兩位編碼者獨立編碼，並計算評分者間信度。" },
        { en: "The details are reported in our full paper.", zh: "細節已在完整論文中報告。" }
      ]
    },
    {
      id: 6,
      question: "這個研究對其他學科或年級有沒有推論性？",
      answers: [
        { en: "This study focused on fifth-grade mathematics.", zh: "本研究聚焦於五年級數學。" },
        { en: "The SRL 4L framework is not subject-specific, so it could be applied to other areas.", zh: "SRL 4L 架構並非學科專屬，因此可應用於其他領域。" },
        { en: "But we would need further studies to confirm this.", zh: "但仍需進一步研究來確認。" }
      ]
    }
  ],

  // ─── 時間掌控表 ───
  timingTable: [
    { slide: 1, title: "Title", time: "0:40", note: "開場不要太快" },
    { slide: 2, title: "Background", time: "1:20", note: "最長背景頁，控制好" },
    { slide: 3, title: "Scaffold–Dependence Tension", time: "0:50", note: "" },
    { slide: 4, title: "SRL 4L and Zimmerman", time: "1:00", note: "" },
    { slide: 5, title: "TALP Platform", time: "0:45", note: "" },
    { slide: 6, title: "TALPer", time: "0:50", note: "" },
    { slide: 7, title: "Research Questions", time: "0:40", note: "" },
    { slide: 8, title: "Pedagogical Framework", time: "1:10", note: "" },
    { slide: 9, title: "Design and Participants", time: "1:00", note: "" },
    { slide: 10, title: "Coding and ENA", time: "1:10", note: "" },
    { slide: 11, title: "Result 1: Learning Outcomes", time: "1:00", note: "🔴 數字頁，放慢" },
    { slide: 12, title: "Result 2: Usage Patterns", time: "1:10", note: "🔴 最難唸，分三口氣" },
    { slide: 13, title: "Result 3: ENA Networks", time: "1:00", note: "" },
    { slide: 14, title: "Discussion: Prior Literature", time: "1:25", note: "" },
    { slide: 15, title: "Discussion: ENA & Pathways", time: "1:25", note: "" },
    { slide: 16, title: "Thank You", time: "0:30", note: "" }
  ],

  // ─── 上台前提示 ───
  preStageTips: [
    "深呼吸，慢開口。第一句說慢一點，後面自然會穩。",
    "每個 /// 都真的停下來，看一眼投影片再說。",
    "數字頁（Slide 11、12）手指投影片，讓眼睛帶著嘴巴走。",
    "問答時聽不懂可以說：\"Could you please repeat the question?\"",
    "不確定答案可以說：\"That's a great question. I would need to check the data to give you a precise answer.\""
  ],

  // ─── Slide 11/12 備案 ───
  emergencyBackup: "The difference was statistically significant — the details are shown on this slide.",

  // ─── 數字唸法口訣 ───
  numberTip: "小數點後「一位一位唸」，不要唸成整數。\n✅ \"four point seven one\"\n❌ \"four point seventy-one\""
};
