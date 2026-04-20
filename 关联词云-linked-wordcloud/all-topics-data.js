window.RELATION_CLOUD_DATA = {
  "theme": "每日一词关联图谱",
  "englishTitle": "Daily Concept Relation Cloud",
  "summary": "汇集 22 个主题词与 198 个相关词条，展示它们之间的概念连接。",
  "description": "这张总图谱自动扫描当前工作区内的主题 JSON，提取每个主题本身以及其中出现的相关词条，并把重复概念合并到同一网络中。你可以把它当作一张总览地图，用来串讲概念之间的上下位关系、邻近概念和跨主题连接。",
  "keywords": [
    "世界模型",
    "人在回路",
    "模型蒸馏",
    "长链推理",
    "数据集划分",
    "可执行数字孪生",
    "思维树",
    "驾驭工程"
  ],
  "nodes": [
    {
      "id": "node-世界模型",
      "label": "世界模型",
      "english": "World Model",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "能在内部表征环境、预测状态变化，并为规划或行动提供依据的模型。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 120
    },
    {
      "id": "node-人在回路",
      "label": "人在回路",
      "english": "Human in the Loop",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "把人的审核、判断或干预嵌入 AI 或自动化流程，使关键输出不完全由系统独立决定的设计方式。",
      "theme_count": 1,
      "mention_count": 3,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json",
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json",
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 106
    },
    {
      "id": "node-模型蒸馏",
      "label": "模型蒸馏",
      "english": "Distillation",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "把更强教师模型的行为压缩到更小学生模型中的训练方法。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 103
    },
    {
      "id": "node-长链推理",
      "label": "长链推理",
      "english": "CoT",
      "shortEnglish": "CoT",
      "group": "主题词",
      "type": "theme",
      "description": "大语言模型在处理复杂任务时，将问题拆成多个相互依赖的中间步骤，并逐步生成最终答案的推理方式。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json",
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 101
    },
    {
      "id": "node-数据集划分",
      "label": "数据集划分",
      "english": "Dataset Split",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "把同一批样本按用途拆成训练集、验证集和测试集，用于训练、调参和最终评估。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 98
    },
    {
      "id": "node-可执行数字孪生",
      "label": "可执行数字孪生",
      "english": "Executable Digital Twin",
      "shortEnglish": "xDT",
      "group": "主题词",
      "type": "theme",
      "description": "可执行数字孪生是从数字孪生中为特定用途提取出的、可独立运行并可接入实际运行环境的数字表示，用于对真实系统进行实时预测、分析、优化与决策支持。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 95
    },
    {
      "id": "node-思维树",
      "label": "思维树",
      "english": "Tree of Thoughts",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "让大模型把中间推理当作可扩展节点，进行分支探索、节点评估与回退搜索的求解框架。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json",
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 93
    },
    {
      "id": "node-驾驭工程",
      "label": "驾驭工程",
      "english": "Harness Engineering",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "围绕大模型搭建上下文、工具、评测、护栏与反馈回路，使智能体可持续、可验证、可控执行任务的系统工程。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 85
    },
    {
      "id": "node-上下文压缩",
      "label": "上下文压缩",
      "english": "Context Compression",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "在不保留全部原始上下文的前提下，把长文本、历史对话或检索结果压缩成更短但仍保留关键信息的表示，再供大语言模型继续推理的方法。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 81
    },
    {
      "id": "node-护栏机制",
      "label": "护栏机制",
      "english": "Guardrails",
      "shortEnglish": "Guardrails",
      "group": "主题词",
      "type": "theme",
      "description": "面向生成式AI的一组边界控制措施，用来限制越界行为、拦截高风险输出并保留可追溯性。",
      "theme_count": 1,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json",
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#f8fbff",
      "archived": false,
      "importance": 71
    },
    {
      "id": "node-流式输出",
      "label": "流式输出",
      "english": "Streaming Output",
      "shortEnglish": "Streaming",
      "group": "主题词",
      "type": "theme",
      "description": "将生成中的内容按片段持续返回并即时展示的输出方式。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json",
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 69
    },
    {
      "id": "node-数据中心",
      "label": "数据中心",
      "english": "Data Center",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "数据中心是容纳 IT 基础设施的物理设施，用于构建、运行应用与服务，并存储和管理相关数据。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260402 数据中心-Data Center\\数据中心-Data Center.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 65
    },
    {
      "id": "node-最小可行产品",
      "label": "最小可行产品",
      "english": "MVP",
      "shortEnglish": "MVP",
      "group": "主题词",
      "type": "theme",
      "description": "以最少可用功能验证核心假设和真实用户需求的首个可运行产品版本。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json",
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 65
    },
    {
      "id": "node-失败安全",
      "label": "失败安全",
      "english": "Fail-Safe",
      "shortEnglish": "Fail-Safe",
      "group": "主题词",
      "type": "theme",
      "description": "系统允许失效，但失效后必须自动进入预先定义的安全状态。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json",
        "curated-expansion"
      ],
      "color": "#f8fbff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-敏捷开发",
      "label": "敏捷开发",
      "english": "Agile Development",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "一种以小步交付、持续反馈和快速调整为核心的软件开发方式。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json",
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 61
    },
    {
      "id": "node-以用户为中心的设计",
      "label": "以用户为中心的设计",
      "english": "User-Centered Design",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "一种围绕用户目标、使用情境与反馈来组织研究、设计、测试和迭代的设计方法；相关国家与国际标准多使用“以人为中心的设计”表述。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 59
    },
    {
      "id": "node-感知延迟",
      "label": "感知延迟",
      "english": "Perceived Latency",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "用户主观感受到的等待时长与响应阻滞，不等于系统真实耗时。",
      "theme_count": 1,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json",
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#f8fbff",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-回退策略",
      "label": "回退策略",
      "english": "Fallback Strategy",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "当主路径失败、风险升高或结果不可信时，系统按预设规则切换到更稳妥执行路径的控制机制。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "curated-expansion"
      ],
      "color": "#f8fbff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-持久世界",
      "label": "持久世界",
      "english": "Persistent World",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "在用户离线后仍可被再次访问、并保留关键状态与变化结果的数字世界。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 39
    },
    {
      "id": "node-邻避现象",
      "label": "邻避现象",
      "english": "NIMBY",
      "shortEnglish": "NIMBY",
      "group": "主题词",
      "type": "theme",
      "description": "居民认可设施有社会必要性，但反对它落在自己居住地附近的现象。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#f8fbff",
      "archived": false,
      "importance": 35
    },
    {
      "id": "node-贪心搜索",
      "label": "贪心搜索",
      "english": "Greedy Search",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "贪心搜索（Greedy Search）指大语言模型在每一步生成时，都直接选择当前分数最高的那个token，一路不采样、不保留其他候选，按最确定的路径继续输出。",
      "theme_count": 1,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260331 贪心搜索-GreedySearch\\greedysearch.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 32
    },
    {
      "id": "node-氛围编程",
      "label": "氛围编程",
      "english": "Vibe Coding",
      "shortEnglish": "",
      "group": "主题词",
      "type": "theme",
      "description": "Vibe Coding 是一种以自然语言描述意图、由 AI 快速生成和修改代码、再由人持续校正与验收的开发方式。",
      "theme_count": 2,
      "mention_count": 0,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260330 氛围编程-VibeCoding\\20260330.json",
        "D:\\专题研究\\one term per day\\Archived\\20260330 氛围编程-VibeCoding\\vibe-coding-content.json"
      ],
      "color": "#f8fbff",
      "archived": true,
      "importance": 16
    },
    {
      "id": "node-规划",
      "label": "规划",
      "english": "Planning",
      "shortEnglish": "Planning",
      "group": "相关词条",
      "type": "related",
      "description": "先形成步骤方案再执行的能力；当任务需要规划时，CoT 往往承担中间推演的作用。",
      "theme_count": 0,
      "mention_count": 3,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json",
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json",
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 114
    },
    {
      "id": "node-仿真",
      "label": "仿真",
      "english": "Simulation",
      "shortEnglish": "Simulation",
      "group": "相关词条",
      "type": "related",
      "description": "在模型中推演系统行为、结果和约束的过程。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 111
    },
    {
      "id": "node-优化",
      "label": "优化",
      "english": "Optimization",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在多个可行方案中寻找更优解的计算过程。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 109
    },
    {
      "id": "node-具身智能",
      "label": "具身智能",
      "english": "Embodied Intelligence",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "让智能体在物理世界中感知、决策和行动，世界模型常是其核心底座。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 106
    },
    {
      "id": "node-搜索",
      "label": "搜索",
      "english": "Search",
      "shortEnglish": "Search",
      "group": "相关词条",
      "type": "related",
      "description": "ToT 的底层思想之一，本质上是在状态空间里找更优路径。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 103
    },
    {
      "id": "node-数字孪生",
      "label": "数字孪生",
      "english": "Digital Twin",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "对真实对象、系统或流程进行持续映射和建模的数字化表示。",
      "theme_count": 0,
      "mention_count": 3,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json",
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json",
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 101
    },
    {
      "id": "node-传感器融合",
      "label": "传感器融合",
      "english": "Sensor Fusion",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "综合多种传感器信息形成更稳定环境表征的方法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 98
    },
    {
      "id": "node-模型预测控制",
      "label": "模型预测控制",
      "english": "Model Predictive Control",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "先预测未来轨迹，再选择当前动作的控制方法，与世界模型天然契合。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 98
    },
    {
      "id": "node-状态估计",
      "label": "状态估计",
      "english": "State Estimation",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "从观测数据中推断系统真实状态的过程。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 98
    },
    {
      "id": "node-基准测试",
      "label": "基准测试",
      "english": "Benchmark",
      "shortEnglish": "Benchmark",
      "group": "扩展术语",
      "type": "related",
      "description": "用标准化数据和任务评价模型或系统表现的做法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 93
    },
    {
      "id": "node-数据泄漏",
      "label": "数据泄漏",
      "english": "Data Leakage",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "未来信息或测试信息误入训练流程，导致评估结果虚高。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json",
        "curated-expansion"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 93
    },
    {
      "id": "node-蒙特卡洛树搜索",
      "label": "蒙特卡洛树搜索",
      "english": "Monte Carlo Tree Search",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "结合采样与树搜索的经典规划方法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 93
    },
    {
      "id": "node-智能体",
      "label": "智能体",
      "english": "Agent",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "能够按目标执行任务的系统，世界模型能为其提供环境预测与行动依据。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 90
    },
    {
      "id": "node-鲁棒性",
      "label": "鲁棒性",
      "english": "Robustness",
      "shortEnglish": "Robustness",
      "group": "扩展术语",
      "type": "related",
      "description": "系统在噪声、分布漂移或异常条件下保持稳定表现的能力。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 90
    },
    {
      "id": "node-交叉验证",
      "label": "交叉验证",
      "english": "Cross-Validation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在数据较少时重复划分与评估，减少单次划分偶然性。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json",
        "curated-expansion"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 88
    },
    {
      "id": "node-可解释性",
      "label": "可解释性",
      "english": "Explainability",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "帮助人工理解系统为何给出某个结果，避免盲目采纳。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 88
    },
    {
      "id": "node-上下文工程",
      "label": "上下文工程",
      "english": "Context Engineering",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "通过减少无效上下文和错误检索，间接缩短用户等待。",
      "theme_count": 0,
      "mention_count": 3,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json",
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 85
    },
    {
      "id": "node-仿真环境",
      "label": "仿真环境",
      "english": "Simulation Environment",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "可供训练和评估智能体的环境，世界模型可直接生成或近似替代它。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-分步推理",
      "label": "分步推理",
      "english": "Step-by-step Reasoning",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把问题按步骤逐一处理的推理方式；它是 CoT 的直观表述。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-剪枝",
      "label": "剪枝",
      "english": "Pruning",
      "shortEnglish": "Pruning",
      "group": "相关词条",
      "type": "related",
      "description": "删除冗余权重、神经元或层的压缩方法，常在蒸馏后恢复性能。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-反事实推演",
      "label": "反事实推演",
      "english": "Counterfactual Reasoning",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模拟“如果采取另一动作会怎样”，是世界模型的重要用途。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-合成数据",
      "label": "合成数据",
      "english": "Synthetic Data",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用模型生成训练样本，世界模型常用于扩展机器人和自动驾驶数据。",
      "theme_count": 0,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json",
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-启发式搜索",
      "label": "启发式搜索",
      "english": "Heuristic Search",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用评分函数决定优先扩展哪些分支。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json",
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-域随机化",
      "label": "域随机化",
      "english": "Domain Randomization",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "通过在仿真中随机化条件提升迁移鲁棒性的训练方法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-基于人类反馈的强化学习",
      "label": "基于人类反馈的强化学习",
      "english": "Reinforcement Learning from Human Feedback, RLHF",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "通过人工偏好反馈优化模型，是训练阶段常见的人在回路方法。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-多智能体",
      "label": "多智能体",
      "english": "Multi-Agent",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "可把不同分支交给不同代理并行探索。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-多模态感知",
      "label": "多模态感知",
      "english": "Multimodal Perception",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "融合视觉、语言和传感器输入，为世界模型提供更完整状态。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-学生模型",
      "label": "学生模型",
      "english": "Student Model",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "接受蒸馏训练的目标模型，通常更小、更快、更便宜。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-小语言模型",
      "label": "小语言模型",
      "english": "Small Language Model",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "参数更少、成本更低的模型形态，是蒸馏最常见的落地方向之一。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-少样本长链推理",
      "label": "少样本长链推理",
      "english": "Few-shot CoT",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "先给出若干带推理过程的示例再让模型作答；它常用于稳定激活 CoT 能力。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-局部不受欢迎土地用途",
      "label": "局部不受欢迎土地用途",
      "english": "LULU",
      "shortEnglish": "LULU",
      "group": "相关词条",
      "type": "related",
      "description": "城市规划中与邻避高度相关的术语，强调土地用途本身的不受欢迎性。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-微调",
      "label": "微调",
      "english": "Fine-Tuning",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "让模型适配具体任务或风格的训练方法，常与蒸馏配合使用。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-思维图",
      "label": "思维图",
      "english": "Graph of Thoughts",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "比树更一般的推理结构，允许更复杂的节点关系。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-推理行动框架",
      "label": "推理-行动框架",
      "english": "ReAct",
      "shortEnglish": "ReAct",
      "group": "相关词条",
      "type": "related",
      "description": "把推理与行动结合，常用于需要调用工具的代理系统。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-推理蒸馏",
      "label": "推理蒸馏",
      "english": "Reasoning Distillation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把强推理模型的步骤模式或偏好迁移到小模型的蒸馏实践。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-推理轨迹",
      "label": "推理轨迹",
      "english": "Reasoning Trace",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模型在求解时形成的中间推理轨迹；CoT 本质上就是一种 reasoning trace。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-搜索空间",
      "label": "搜索空间",
      "english": "Search Space",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "问题所有候选状态与路径构成的空间。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-教师模型",
      "label": "教师模型",
      "english": "Teacher Model",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在蒸馏中提供监督信号的强模型，决定学生主要学习什么。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-智能体式ai",
      "label": "智能体式AI",
      "english": "Agentic AI",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把推理、工具、记忆和行动串成系统，ToT 可作为其中的推理模块。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-最佳优先搜索",
      "label": "最佳优先搜索",
      "english": "Best-First Search",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "按启发式评分快速扩展最有希望节点的搜索方法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-检索增强生成",
      "label": "检索增强生成",
      "english": "Retrieval-Augmented Generation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "先检索外部知识再送入模型；上下文压缩常用于整理检索回来的长材料。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json",
        "curated-expansion"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-测试时计算",
      "label": "测试时计算",
      "english": "Test-Time Compute",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "在推理阶段增加搜索、采样或验证计算以提升结果质量。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-温度缩放",
      "label": "温度缩放",
      "english": "Temperature Scaling",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "调节输出分布平滑程度的技术，常用于增强蒸馏信号。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-潜在空间动力学",
      "label": "潜在空间动力学",
      "english": "Latent Space Dynamics",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在压缩表示中学习状态转移，是很多世界模型的技术核心。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260407  世界模型-World Model\\World Model.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-自洽采样",
      "label": "自洽采样",
      "english": "Self-Consistency",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "对同一问题生成多条推理链并比较结果的方法；它常用于提升 CoT 的可靠性。",
      "theme_count": 0,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json",
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-记忆向量",
      "label": "记忆向量",
      "english": "Memory Vector",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把较长上下文编码成稠密向量表示，供后续推理阶段继续调用。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-零样本长链推理",
      "label": "零样本长链推理",
      "english": "Zero-shot CoT",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "不给示例、只要求模型分步思考的方式； CoT 的一种轻量用法。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-验证器模型",
      "label": "验证器模型",
      "english": "Verifier Model",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "专门用于评估候选解或中间推理质量的模型。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 83
    },
    {
      "id": "node-长上下文建模",
      "label": "长上下文建模",
      "english": "Long-Context Modeling",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "面向长输入窗口的表示、检索和推理能力。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 81
    },
    {
      "id": "node-束搜索",
      "label": "束搜索",
      "english": "Beam Search",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "保留若干高分候选继续展开，与 ToT 的剪枝思想相近。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260405 思维树-Tree of Thoughts\\Tree of Thoughts.json",
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 78
    },
    {
      "id": "node-校准",
      "label": "校准",
      "english": "Calibration",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "让模型置信度与真实正确率更一致的质量属性。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 78
    },
    {
      "id": "node-过程监督",
      "label": "过程监督",
      "english": "Process Supervision",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "对中间推理过程而非仅最终结果进行监督。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 78
    },
    {
      "id": "node-持续交付",
      "label": "持续交付",
      "english": "Continuous Delivery, CD",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "让软件随时保持可发布状态，使增量交付真正可落地。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json",
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 74
    },
    {
      "id": "node-提示词工程",
      "label": "提示词工程",
      "english": "Prompt Engineering",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "更聚焦提示词写法，范围小于驾驭工程。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 74
    },
    {
      "id": "node-泛化",
      "label": "泛化",
      "english": "Generalization",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模型在未见数据上的表现能力，是划分数据集要检验的核心。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 74
    },
    {
      "id": "node-闭环控制",
      "label": "闭环控制",
      "english": "Closed-Loop Control",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "系统根据反馈持续修正动作的控制方式。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json",
        "curated-expansion"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 74
    },
    {
      "id": "node-可访问性",
      "label": "可访问性",
      "english": "Accessibility",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "确保不同能力用户都能使用，是用户中心设计的重要边界条件。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 71
    },
    {
      "id": "node-智能体评测",
      "label": "智能体评测",
      "english": "Agent Evals",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用可复现评测验证回退触发是否合理、回退结果是否更安全。",
      "theme_count": 0,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 69
    },
    {
      "id": "node-调用追踪",
      "label": "调用追踪",
      "english": "Tracing",
      "shortEnglish": "Tracing",
      "group": "相关词条",
      "type": "related",
      "description": "记录调用链和运行轨迹，便于复盘、调试和审计。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 69
    },
    {
      "id": "node-开发运维一体化",
      "label": "开发运维一体化",
      "english": "DevOps",
      "shortEnglish": "DevOps",
      "group": "相关词条",
      "type": "related",
      "description": "把开发、测试、部署和运维连成闭环，补上敏捷“交付到运行”的最后一段。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 67
    },
    {
      "id": "node-智能体编排",
      "label": "智能体编排",
      "english": "Agent Orchestration",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "强调多步骤或多代理调度，是驾驭工程的重要组成。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 67
    },
    {
      "id": "node-轨迹规划",
      "label": "轨迹规划",
      "english": "Trajectory Planning",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "面向连续动作和时序约束的路径规划。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 67
    },
    {
      "id": "node-运动规划",
      "label": "运动规划",
      "english": "Motion Planning",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "为机器人或执行体规划可行动作路径。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 67
    },
    {
      "id": "node-仿真到现实迁移",
      "label": "仿真到现实迁移",
      "english": "Sim2Real",
      "shortEnglish": "Sim2Real",
      "group": "扩展术语",
      "type": "related",
      "description": "把仿真环境中的学习结果迁移到真实系统中的过程。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 65
    },
    {
      "id": "node-记忆管理",
      "label": "记忆管理",
      "english": "Memory Management",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "管理长期、短期与工作记忆内容的策略集合。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 65
    },
    {
      "id": "node-位置偏置",
      "label": "位置偏置",
      "english": "Position Bias",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "长上下文里，模型对不同位置的信息关注并不均匀；压缩常被用来提升关键信息密度。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-压缩摘要",
      "label": "压缩摘要",
      "english": "Compaction",
      "shortEnglish": "Compaction",
      "group": "相关词条",
      "type": "related",
      "description": "把接近窗口上限的历史上下文压成高保真摘要，再开启新一轮上下文。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-可观测性",
      "label": "可观测性",
      "english": "Observability",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "没有日志、指标和轨迹，就无法知道回退何时发生、是否有效。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-提示注入",
      "label": "提示注入",
      "english": "Prompt Injection",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "利用文本操纵模型或代理执行非预期行为。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-提示词压缩",
      "label": "提示词压缩",
      "english": "Prompt Compression",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "更偏向压缩提示词、示例和输入文本，通常可视为上下文压缩的一个具体子类。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-提示词方法",
      "label": "提示词方法",
      "english": "Prompting",
      "shortEnglish": "Prompting",
      "group": "相关词条",
      "type": "related",
      "description": "通过提示语引导模型输出的方式；CoT 常通过特定 prompting 被显式触发。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260401 长链推理-CoT\\CoT.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-注意力预算",
      "label": "注意力预算",
      "english": "Attention Budget",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模型对上下文的有效关注能力可视为有限资源；上下文压缩本质上是在节约这部分预算。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-结束标记",
      "label": "结束标记",
      "english": "End-of-Stream Marker",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用于说明流式响应已经完成的信号。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-软提示",
      "label": "软提示",
      "english": "Soft Prompt",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用连续向量而非自然语言 token 承载提示信息，是连续表示压缩的一种形式。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-长上下文",
      "label": "长上下文",
      "english": "Long Context",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "指模型处理超长输入的能力；上下文压缩常用于缓解长上下文带来的成本和噪声问题。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 61
    },
    {
      "id": "node-人在环上",
      "label": "人在环上",
      "english": "Human-on-the-Loop, HOTL",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "人主要监控系统运行，可在必要时暂停或接管。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-人在环外",
      "label": "人在环外",
      "english": "Human-out-of-the-Loop, HOOTL",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "系统自主度更高，人不在即时决策链内。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-人工监督",
      "label": "人工监督",
      "english": "Human Oversight",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "更偏治理与职责配置，是人在回路的制度化表达。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-人机协同",
      "label": "人机协同",
      "english": "Human-AI Collaboration",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "更宽的上位概念，人在回路是其中一种控制与分工方式。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-大型多人在线角色扮演游戏",
      "label": "大型多人在线角色扮演游戏",
      "english": "MMORPG",
      "shortEnglish": "MMORPG",
      "group": "相关词条",
      "type": "related",
      "description": "最典型的持久世界应用形态，角色、经济和社交关系都会长期延续。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-异常升级",
      "label": "异常升级",
      "english": "Exception Escalation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把低置信度或高风险样本送入人工处理的流程机制。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-用户研究",
      "label": "用户研究",
      "english": "User Research",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "UCD 的起点，用来理解用户目标、行为与痛点。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-精益创业",
      "label": "精益创业",
      "english": "Lean Startup",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "MVP 最经典的方法论来源，强调用最小投入换取最快学习。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json",
        "curated-expansion"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-红队测试",
      "label": "红队测试",
      "english": "Red Teaming",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用对抗性方法检验护栏是否会被突破。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-风险评估",
      "label": "风险评估",
      "english": "Risk Assessment",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "决定哪些场景必须加严护栏。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-验证式学习",
      "label": "验证式学习",
      "english": "Validated Learning",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "MVP 的核心目标，不是交付功能本身，而是验证假设是否成立。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json",
        "curated-expansion"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 59
    },
    {
      "id": "node-任务分解",
      "label": "任务分解",
      "english": "Task Decomposition",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "将复杂问题拆分为多个较小步骤或子任务。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 57
    },
    {
      "id": "node-提示缓存",
      "label": "提示缓存",
      "english": "Prompt Caching",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "复用重复前缀的计算结果以降低成本；它优化的是计算复用，不是内容压缩。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260410 上下文压缩-Context Compression\\Context Compression.json",
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 57
    },
    {
      "id": "node-自我反思",
      "label": "自我反思",
      "english": "Self-Reflection",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "模型对自身中间结果进行回看、修正与再判断。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 57
    },
    {
      "id": "node-可用性",
      "label": "可用性",
      "english": "Usability",
      "shortEnglish": "Usability",
      "group": "相关词条",
      "type": "related",
      "description": "关注有效性、效率和满意度，是 UCD 的核心评价维度。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 55
    },
    {
      "id": "node-极限编程",
      "label": "极限编程",
      "english": "Extreme Programming, XP",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "强调结对编程、TDD、持续集成等工程实践，是敏捷的重要技术流派。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json",
        "curated-expansion"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 55
    },
    {
      "id": "node-看板",
      "label": "看板",
      "english": "Kanban",
      "shortEnglish": "Kanban",
      "group": "相关词条",
      "type": "related",
      "description": "通过可视化流程与限制在制品提升流动效率，常与敏捷结合使用。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json",
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 55
    },
    {
      "id": "node-交互设计",
      "label": "交互设计",
      "english": "Interaction Design",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把需求转成可操作的流程、反馈和状态变化。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 53
    },
    {
      "id": "node-设计思维",
      "label": "设计思维",
      "english": "Design Thinking",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "强调以用户为中心、快速原型和迭代验证的问题解决方法。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 53
    },
    {
      "id": "node-分层抽样",
      "label": "分层抽样",
      "english": "Stratified Sampling",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "按类别比例切分数据，避免小类在子集中失真。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json",
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 52
    },
    {
      "id": "node-可用性测试",
      "label": "可用性测试",
      "english": "Usability Testing",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "通过任务测试发现流程、界面和内容中的真实障碍。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 52
    },
    {
      "id": "node-服务设计",
      "label": "服务设计",
      "english": "Service Design",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把界面外的流程、角色和触点纳入整体体验设计。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 52
    },
    {
      "id": "node-产品市场匹配",
      "label": "产品市场匹配",
      "english": "Product-Market Fit, PMF",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "MVP 常被用来寻找 PMF 的早期信号。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-产品市场契合",
      "label": "产品市场契合",
      "english": "Product-Market Fit",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "产品真正满足目标市场核心需求的状态。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-产品待办列表",
      "label": "产品待办列表",
      "english": "Product Backlog",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "敏捷团队持续排序和切分工作的核心清单。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-假设验证",
      "label": "假设验证",
      "english": "Hypothesis Validation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "MVP 本质上是在验证问题、方案、用户行为或商业模式假设。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-持续集成",
      "label": "持续集成",
      "english": "Continuous Integration, CI",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "频繁合并代码并自动验证，是敏捷团队保持小步快跑的基础设施。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-敏捷短冲框架",
      "label": "敏捷短冲框架",
      "english": "Scrum",
      "shortEnglish": "Scrum",
      "group": "相关词条",
      "type": "related",
      "description": "中文通常不硬译，直接写 Scrum；它用角色、事件和工件组织迭代交付。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-概念验证",
      "label": "概念验证",
      "english": "Proof of Concept, PoC",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "更偏技术可行性验证，常发生在 MVP 之前。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-用户需求",
      "label": "用户需求",
      "english": "User Needs",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "MVP 必须围绕真实需求设计，不能只围绕团队想做什么。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-阿尔法版本",
      "label": "阿尔法版本",
      "english": "Alpha",
      "shortEnglish": "Alpha",
      "group": "相关词条",
      "type": "related",
      "description": "常用于较小范围内试做和内部验证，可能先于或重叠于 MVP。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 50
    },
    {
      "id": "node-交互到下一次绘制",
      "label": "交互到下一次绘制",
      "english": "INP, Interaction to Next Paint",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "衡量交互后多久出现下一次可见更新，是感知延迟的重要网页指标。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-参与式设计",
      "label": "参与式设计",
      "english": "Participatory Design",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "强调用户与利益相关方直接参与共创，和 UCD 有交叉但不完全等同。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-双钻模型",
      "label": "双钻模型",
      "english": "Double Diamond",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "把问题发现与解决过程拆成发散和收敛两轮的设计框架。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-后台执行",
      "label": "后台执行",
      "english": "Background Execution",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把长任务移到前台之外，减少用户被迫停留在等待界面。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-实时用户监测",
      "label": "实时用户监测",
      "english": "RUM, Real User Monitoring",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "从真实用户侧测量交互性能，而不是只看实验室指标。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-用户故事",
      "label": "用户故事",
      "english": "User Story",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用用户价值描述需求，便于团队拆分、估算和排序。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-设计系统",
      "label": "设计系统",
      "english": "Design System",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把经过验证的组件、规范和模式沉淀为可复用资产。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-进度指示器",
      "label": "进度指示器",
      "english": "Progress Indicator",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "把不可见计算转成可见状态，帮助用户理解等待。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 48
    },
    {
      "id": "node-任务交接",
      "label": "任务交接",
      "english": "Handoff",
      "shortEnglish": "Handoff",
      "group": "相关词条",
      "type": "related",
      "description": "把任务、状态和上下文交给另一个代理或人工，是回退链路的重要实现形式。",
      "theme_count": 0,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json",
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 46
    },
    {
      "id": "node-审批策略",
      "label": "审批策略",
      "english": "Approval Policy",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "定义哪些行为必须获得人工或系统批准后才能执行。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 46
    },
    {
      "id": "node-服务蓝图",
      "label": "服务蓝图",
      "english": "Service Blueprint",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "描述前台接触点与后台流程协同关系的服务设计工具。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 46
    },
    {
      "id": "node-升级机制",
      "label": "升级机制",
      "english": "Escalation",
      "shortEnglish": "Escalation",
      "group": "扩展术语",
      "type": "related",
      "description": "当风险、异常或不确定性升高时转交人工或上级处理。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 45
    },
    {
      "id": "node-委派",
      "label": "委派",
      "english": "Delegation",
      "shortEnglish": "Delegation",
      "group": "扩展术语",
      "type": "related",
      "description": "把子任务分配给其他执行单元或智能体的机制。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 45
    },
    {
      "id": "node-kl散度",
      "label": "KL 散度",
      "english": "KL Divergence",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "比较教师与学生输出分布差异的常用损失函数。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-主动学习",
      "label": "主动学习",
      "english": "Active Learning",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "优先把最有价值、最不确定的数据交给人工标注与反馈。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-乐观界面",
      "label": "乐观界面",
      "english": "Optimistic UI",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "先显示预期成功结果，再在后台确认，可显著降低体感等待。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-优雅降级",
      "label": "优雅降级",
      "english": "Graceful Degradation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在功能缩水的前提下维持基本可用，是典型回退方式。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-信息架构",
      "label": "信息架构",
      "english": "Information Architecture",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "决定信息如何组织与被找到，直接影响任务完成效率。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\【作废】以用户为中心的设计-User-Centered Design\\User-Centered Design.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-停止生成",
      "label": "停止生成",
      "english": "Stop Generation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在模型尚未输出结束时主动中断生成过程的控制能力。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-公众参与",
      "label": "公众参与",
      "english": "Public Participation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "降低信息不对称、提升信任和减少误判的核心治理机制。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-内容审核",
      "label": "内容审核",
      "english": "Content Moderation",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "对输入或输出做违规识别与处置。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-冗余",
      "label": "冗余",
      "english": "Redundancy",
      "shortEnglish": "Redundancy",
      "group": "相关词条",
      "type": "related",
      "description": "用多通道、多传感器或后备部件提高容错和安全切换能力。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-分块传输",
      "label": "分块传输",
      "english": "Chunked Transfer Encoding",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "HTTP 中按数据块持续发送响应内容的机制。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-制造执行系统",
      "label": "制造执行系统",
      "english": "MES",
      "shortEnglish": "MES",
      "group": "相关词条",
      "type": "related",
      "description": "面向生产执行过程的制造执行系统。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-刷新策略",
      "label": "刷新策略",
      "english": "Flush Strategy",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "服务端决定何时把缓冲内容立即发送出去的策略。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-功能安全",
      "label": "功能安全",
      "english": "Functional Safety",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "通过安全功能在系统失效时维持可接受风险，是失败安全的重要制度化表达。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-单点故障",
      "label": "单点故障",
      "english": "Single Point Failure",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "一个元件失效就可能造成危险后果，失败安全设计要优先识别它。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-原型",
      "label": "原型",
      "english": "Prototype",
      "shortEnglish": "Prototype",
      "group": "相关词条",
      "type": "related",
      "description": "更偏交互或方案表达，未必能在真实场景中运行。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-回滚",
      "label": "回滚",
      "english": "Rollback",
      "shortEnglish": "Rollback",
      "group": "相关词条",
      "type": "related",
      "description": "当错误写入已经发生时，把系统状态退回安全版本。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-回顾会议",
      "label": "回顾会议",
      "english": "Retrospective",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "定期检查团队协作、流程和工程实践，推动持续改进。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260414 敏捷开发-Agile Development\\Agile Development.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-失效保安",
      "label": "失效保安",
      "english": "Fail-Secure",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "失效后优先维持保全或防入侵状态，经常与失败安全并列比较。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-失效保持运行",
      "label": "失效保持运行",
      "english": "Fail-Operational",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "关键故障后先维持一段受控运行，再进入安全状态。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-失效模式与影响分析",
      "label": "失效模式与影响分析",
      "english": "FMEA",
      "shortEnglish": "FMEA",
      "group": "相关词条",
      "type": "related",
      "description": "系统化识别失效模式、后果与控制措施的方法，常用于前期设计。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-安全完整性等级",
      "label": "安全完整性等级",
      "english": "SIL",
      "shortEnglish": "SIL",
      "group": "相关词条",
      "type": "related",
      "description": "IEC 61508 体系中衡量安全功能可靠性的等级指标。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-安全对齐",
      "label": "安全对齐",
      "english": "Safety Alignment",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "让模型行为更接近预期目标与安全边界。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-安全状态",
      "label": "安全状态",
      "english": "Safe State",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "系统在异常时应自动转入的目标状态，是理解失败安全的中心概念。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-实时数据",
      "label": "实时数据",
      "english": "Real-Time Data",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "随时间持续更新、可用于反映当前状态的数据。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-审计日志",
      "label": "审计日志",
      "english": "Audit Log",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "记录触发、处置和例外，支撑追责与复盘。",
      "theme_count": 0,
      "mention_count": 2,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json",
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-工具使用",
      "label": "工具使用",
      "english": "Tool Use",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模型调用外部系统的能力，需要由驾驭工程加上边界与规则。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-开放世界",
      "label": "开放世界",
      "english": "Open World",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "常被混淆的相近概念，重点在空间开放，不必然具有持久状态。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-性能等级",
      "label": "性能等级",
      "english": "PL",
      "shortEnglish": "PL",
      "group": "相关词条",
      "type": "related",
      "description": "ISO 13849 体系中用于评价机械安全控制系统风险降低能力的等级。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-控制指令",
      "label": "控制指令",
      "english": "Control Command",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "发送到设备或系统端、用于触发动作的执行命令。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-操作手册",
      "label": "操作手册",
      "english": "Runbook",
      "shortEnglish": "Runbook",
      "group": "相关词条",
      "type": "related",
      "description": "把执行规则、异常处理和升级路径写成可操作规范。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260406 驾驭工程-Harness Engineering\\Harness Engineering.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-故障容错",
      "label": "故障容错",
      "english": "Fault Tolerance",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "系统在部件失效后仍继续运行，强调连续性而不只是不出危险。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-故障转移",
      "label": "故障转移",
      "english": "Failover",
      "shortEnglish": "Failover",
      "group": "相关词条",
      "type": "related",
      "description": "切换到冗余实例或区域，偏基础设施层高可用。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-数字水印",
      "label": "数字水印",
      "english": "Digital Watermarking",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "为生成内容增加可识别或可追溯标记。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-断路器",
      "label": "断路器",
      "english": "Circuit Breaker",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "检测持续失败后临时熔断，防止系统在坏路径上反复消耗。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-早停",
      "label": "早停",
      "english": "Early Stopping",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "根据验证集指标决定何时停止训练，抑制过拟合。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-时间切分",
      "label": "时间切分",
      "english": "Time-based Split",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "按时间顺序划分训练、验证、测试，常用于时序预测。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-服务器分片",
      "label": "服务器分片",
      "english": "Shard",
      "shortEnglish": "Shard",
      "group": "相关词条",
      "type": "related",
      "description": "大型在线世界常用的分片概念，不同 shard 可以承载不同持久状态。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-权限控制",
      "label": "权限控制",
      "english": "Access Control",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "决定模型能访问什么工具、数据与动作。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-模型卡",
      "label": "模型卡",
      "english": "Model Card",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "披露模型能力、限制、风险和适用边界。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-测试版",
      "label": "测试版",
      "english": "Beta",
      "shortEnglish": "Beta",
      "group": "相关词条",
      "type": "related",
      "description": "通常意味着产品更完整，开始扩大试用和修复稳定性问题。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260409 最小可行产品-MVP\\MVP.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-测试集",
      "label": "测试集",
      "english": "Test Set",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用于开发后期的最终评估，检验真实泛化能力。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-状态同步",
      "label": "状态同步",
      "english": "State Synchronization",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "前后端对生成进度、完成状态和异常状态保持一致。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-监控与数据采集系统",
      "label": "监控与数据采集系统",
      "english": "SCADA",
      "shortEnglish": "SCADA",
      "group": "相关词条",
      "type": "related",
      "description": "用于监控和控制工业现场设备的系统架构。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-看门狗",
      "label": "看门狗",
      "english": "Watchdog",
      "shortEnglish": "Watchdog",
      "group": "相关词条",
      "type": "related",
      "description": "监测软件或控制回路是否失常，异常时触发复位、停机或安全切换。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-社会稳定风险评估",
      "label": "社会稳定风险评估",
      "english": "Social Stability Risk Assessment",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "重大项目常用的前置评估工具，用于识别群体性冲突风险。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-社区收益协议",
      "label": "社区收益协议",
      "english": "Community Benefits Agreement",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "通过补偿、就业、基金或公共服务分享项目收益的安排。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-置信度阈值",
      "label": "置信度阈值",
      "english": "Confidence Threshold",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "常用来决定哪些结果自动通过，哪些结果转人工复核。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-联锁",
      "label": "联锁",
      "english": "Interlock",
      "shortEnglish": "Interlock",
      "group": "相关词条",
      "type": "related",
      "description": "通过条件约束阻止危险动作，是实现失败安全的常见机制。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260417 失败安全-fail-safe\\Fail-Safe.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-背压",
      "label": "背压",
      "english": "Backpressure",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "接收方处理速度跟不上发送速度时的流量控制问题。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-自动化偏误",
      "label": "自动化偏误",
      "english": "Automation Bias",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "人过度依赖系统建议，是 HITL 设计必须重点防范的风险。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260408 人在回路-Human in the Loop\\Human in the Loop.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-训练集",
      "label": "训练集",
      "english": "Training Set",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用于拟合模型参数，是模型学习的样本来源。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-误差分析",
      "label": "误差分析",
      "english": "Error Analysis",
      "shortEnglish": "",
      "group": "扩展术语",
      "type": "related",
      "description": "通过系统化分析错误模式改进数据、模型或流程。",
      "theme_count": 0,
      "mention_count": 0,
      "sources": [
        "curated-expansion"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-越狱",
      "label": "越狱",
      "english": "Jailbreak",
      "shortEnglish": "Jailbreak",
      "group": "相关词条",
      "type": "related",
      "description": "绕过系统限制，让模型输出本应拒绝的内容。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260416 护栏机制-Guardrails\\Guardrails.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-软标签",
      "label": "软标签",
      "english": "Soft Labels",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "教师输出的概率分布，比单一正确答案包含更多类别关系信息。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#b5f0cd",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-边缘计算",
      "label": "边缘计算",
      "english": "Edge Computing",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "在靠近现场设备的位置完成部分数据处理与响应。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-过拟合",
      "label": "过拟合",
      "english": "Overfitting",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "模型记住训练样本细节，导致对新样本表现变差。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-连接保持",
      "label": "连接保持",
      "english": "Keep-Alive",
      "shortEnglish": "Keep-Alive",
      "group": "相关词条",
      "type": "related",
      "description": "在一次会话中维持连接持续可用的机制。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-重试策略",
      "label": "重试策略",
      "english": "Retry Policy",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "处理瞬时故障的第一层手段，但不等于真正回退。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260418 回退策略-fallback-strategy\\fallback-strategy.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-量化",
      "label": "量化",
      "english": "Quantization",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "降低参数精度以减少显存和算力消耗，是另一类部署压缩手段。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260411 模型蒸馏-distillation\\distillation.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-长连接",
      "label": "长连接",
      "english": "Long-Lived Connection",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "连接建立后在一段时间内保持不断开，用于持续传输数据。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-预测性维护",
      "label": "预测性维护",
      "english": "Predictive Maintenance",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "根据状态预测故障并提前安排维护的方式。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260404 可执行数字孪生-Executable Digital Twin\\Executable Digital Twin.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-风险感知",
      "label": "风险感知",
      "english": "Risk Perception",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "居民对污染、安全、噪声和房价影响的主观判断，常比技术参数更能驱动反对。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-首字时间",
      "label": "首字时间",
      "english": "TTFT, Time to First Token",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "生成式 AI 中衡量首个 token 到达的时间，直接影响“开始响应”的体感。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-首字节时间",
      "label": "首字节时间",
      "english": "Time To First Byte, TTFB",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "从发起请求到收到首个响应字节之间的时间。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260403 流式输出-Streaming Output\\Streaming Output.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-首次输入延迟",
      "label": "首次输入延迟",
      "english": "FID, First Input Delay",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "较早期的交互响应指标，已被 INP 取代。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\20260419 感知延迟-Perceived Latency\\Perceived Latency.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-验证集",
      "label": "验证集",
      "english": "Validation Set",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "用于调参、选模型、早停和比较实验方案。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260415 数据集划分-Dataset Split\\Dataset Split.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 40
    },
    {
      "id": "node-环境影响评价",
      "label": "环境影响评价",
      "english": "Environmental Impact Assessment, EIA",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "项目落地前识别环境影响和开展公众参与的关键程序。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 33
    },
    {
      "id": "node-环境正义",
      "label": "环境正义",
      "english": "Environmental Justice",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "关注污染和负担是否不成比例地压在弱势社区身上。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 33
    },
    {
      "id": "node-互操作性",
      "label": "互操作性",
      "english": "Interoperability",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "多个世界之间共享身份、资产或数据的能力，是持久世界进一步扩展的重要方向。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#ffd3cb",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-会话制多人游戏",
      "label": "会话制多人游戏",
      "english": "Session-based Multiplayer Game",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "与持久世界相对，通常以单局匹配和局后重置为主。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#ffd9a0",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-元宇宙",
      "label": "元宇宙",
      "english": "Metaverse",
      "shortEnglish": "Metaverse",
      "group": "相关词条",
      "type": "related",
      "description": "更宏观的社会技术叙事，通常把持久世界视为基础组成部分。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-土地利用冲突",
      "label": "土地利用冲突",
      "english": "Land-use Conflict",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "设施选址、用途转换与社区预期之间的冲突，是邻避的常见上位问题。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-状态持久化",
      "label": "状态持久化",
      "english": "State Persistence",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "数据库与服务端设计中的核心能力，是持久世界成立的技术前提。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#f7ecae",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-程序正义",
      "label": "程序正义",
      "english": "Procedural Justice",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "公众是否被充分告知、听取和回应，往往决定邻避冲突的烈度。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-虚拟世界",
      "label": "虚拟世界",
      "english": "Virtual World",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "持久世界的上位概念之一，强调可居住、可互动的数字空间。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-邻利主义",
      "label": "邻利主义",
      "english": "YIMBY, Yes In My Backyard",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "与邻避相对，主张以更公平机制接受住房或必要设施建设。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-邻避主义",
      "label": "邻避主义",
      "english": "NIMBYism",
      "shortEnglish": "NIMBYism",
      "group": "相关词条",
      "type": "related",
      "description": "由 NIMBY 派生出的名词，更强调一种持续性的排斥倾向或社会态度。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#e4d2ff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-邻避设施",
      "label": "邻避设施",
      "english": "NIMBY Facility",
      "shortEnglish": "",
      "group": "相关词条",
      "type": "related",
      "description": "最容易触发周边反对的设施类型，是邻避现象的直接对象。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\关联词云-linked-wordcloud\\20260414 邻避现象-NIMBY\\NIMBY.json"
      ],
      "color": "#c9eeff",
      "archived": false,
      "importance": 32
    },
    {
      "id": "node-领域世界",
      "label": "领域世界",
      "english": "Realm",
      "shortEnglish": "Realm",
      "group": "相关词条",
      "type": "related",
      "description": "Unity 等平台中的实现术语，指长生命周期、可持续访问的世界实例。",
      "theme_count": 0,
      "mention_count": 1,
      "sources": [
        "D:\\专题研究\\one term per day\\Archived\\20260413 持久世界-Persistent World\\Persistent World.json"
      ],
      "color": "#9fe6ff",
      "archived": false,
      "importance": 32
    }
  ],
  "links": [
    {
      "source": "node-上下文压缩",
      "target": "node-提示缓存",
      "strength": 10,
      "description": "复用重复前缀的计算结果以降低成本；它优化的是计算复用，不是内容压缩。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-交叉验证",
      "target": "node-数据集划分",
      "strength": 10,
      "description": "在数据较少时重复划分与评估，减少单次划分偶然性。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-护栏机制",
      "strength": 10,
      "description": "把关键判断交给人工审批或复核。",
      "signals": [
        "explicit",
        "shared_related_terms"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-驾驭工程",
      "strength": 10,
      "description": "把人工审批或复核嵌入执行链条，降低高风险错误。",
      "signals": [
        "explicit",
        "shared_related_terms"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-护栏机制",
      "strength": 10,
      "description": "限制模型越界输出和危险动作，常与回退策略联动触发。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-长链推理",
      "strength": 10,
      "description": "把推理从单条链扩展为多分支搜索的框架；可以看作比 CoT 更复杂的推理结构。",
      "signals": [
        "explicit",
        "shared_related_terms"
      ],
      "explicit": true
    },
    {
      "source": "node-感知延迟",
      "target": "node-流式输出",
      "strength": 10,
      "description": "边生成边呈现内容，常用于降低静默等待。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-感知延迟",
      "target": "node-驾驭工程",
      "strength": 10,
      "description": "把流式反馈、工具状态、重试和人工接管组织成完整运行壳层。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-持续交付",
      "target": "node-敏捷开发",
      "strength": 10,
      "description": "让软件随时保持可发布状态，使增量交付真正可落地。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-敏捷开发",
      "target": "node-最小可行产品",
      "strength": 10,
      "description": "强调小步快跑、持续迭代，与 MVP 的交付节奏高度相容。",
      "signals": [
        "explicit",
        "shared_related_terms"
      ],
      "explicit": true
    },
    {
      "source": "node-敏捷开发",
      "target": "node-极限编程",
      "strength": 10,
      "description": "强调结对编程、TDD、持续集成等工程实践，是敏捷的重要技术流派。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-敏捷开发",
      "target": "node-看板",
      "strength": 10,
      "description": "通过可视化流程与限制在制品提升流动效率，常与敏捷结合使用。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-精益创业",
      "strength": 10,
      "description": "MVP 最经典的方法论来源，强调用最小投入换取最快学习。",
      "signals": [
        "curated_expansion",
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-检索增强生成",
      "strength": 9,
      "description": "先检索外部知识再送入模型；上下文压缩常用于整理检索回来的长材料。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-分层抽样",
      "target": "node-数据集划分",
      "strength": 9,
      "description": "按类别比例切分数据，避免小类在子集中失真。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-闭环控制",
      "strength": 9,
      "description": "系统根据反馈持续修正动作的控制方式。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-启发式搜索",
      "target": "node-思维树",
      "strength": 9,
      "description": "用评分函数决定优先扩展哪些分支。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-驾驭工程",
      "strength": 9,
      "description": "是稳定智能体系统和交互系统的重要保护层。",
      "signals": [
        "curated_expansion",
        "shared_related_terms",
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-束搜索",
      "strength": 9,
      "description": "保留若干高分候选继续展开，与 ToT 的剪枝思想相近。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-驾驭工程",
      "strength": 9,
      "description": "用于限制风险输出、越权操作和不合规行为。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-数据泄漏",
      "target": "node-数据集划分",
      "strength": 9,
      "description": "未来信息或测试信息误入训练流程，导致评估结果虚高。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-验证式学习",
      "strength": 9,
      "description": "MVP 的核心目标，不是交付功能本身，而是验证假设是否成立。",
      "signals": [
        "curated_expansion",
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文工程",
      "target": "node-驾驭工程",
      "strength": 8,
      "description": "负责组织模型可见的信息，是驾驭工程的基础层。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-回退策略",
      "strength": 8,
      "description": "高风险任务最常见的终极回退路径之一。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-规划",
      "strength": 8,
      "description": "在执行前先看几步、先比几种方案，正是 ToT 擅长的场景。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-规划",
      "target": "node-长链推理",
      "strength": 8,
      "description": "先形成步骤方案再执行的能力；当任务需要规划时，CoT 往往承担中间推演的作用。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-压缩摘要",
      "strength": 7,
      "description": "把接近窗口上限的历史上下文压成高保真摘要，再开启新一轮上下文。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-提示词压缩",
      "strength": 7,
      "description": "更偏向压缩提示词、示例和输入文本，通常可视为上下文压缩的一个具体子类。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-记忆向量",
      "strength": 7,
      "description": "把较长上下文编码成稠密向量表示，供后续推理阶段继续调用。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-软提示",
      "strength": 7,
      "description": "用连续向量而非自然语言 token 承载提示信息，是连续表示压缩的一种形式。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-长上下文",
      "strength": 7,
      "description": "指模型处理超长输入的能力；上下文压缩常用于缓解长上下文带来的成本和噪声问题。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文工程",
      "target": "node-感知延迟",
      "strength": 7,
      "description": "通过减少无效上下文和错误检索，间接缩短用户等待。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-具身智能",
      "strength": 7,
      "description": "让智能体在物理世界中感知、决策和行动，世界模型常是其核心底座。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-反事实推演",
      "strength": 7,
      "description": "模拟“如果采取另一动作会怎样”，是世界模型的重要用途。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-数字孪生",
      "strength": 7,
      "description": "现实对象的数字映射，与世界模型结合后可进一步支持预测和优化。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-智能体",
      "strength": 7,
      "description": "能够按目标执行任务的系统，世界模型能为其提供环境预测与行动依据。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-规划",
      "strength": 7,
      "description": "基于未来预测选择动作序列，是世界模型服务决策的直接出口。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-主动学习",
      "target": "node-人在回路",
      "strength": 7,
      "description": "优先把最有价值、最不确定的数据交给人工标注与反馈。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-交互到下一次绘制",
      "target": "node-感知延迟",
      "strength": 7,
      "description": "衡量交互后多久出现下一次可见更新，是感知延迟的重要网页指标。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-人在环上",
      "strength": 7,
      "description": "人主要监控系统运行，可在必要时暂停或接管。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-人在环外",
      "strength": 7,
      "description": "系统自主度更高，人不在即时决策链内。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-审计日志",
      "strength": 7,
      "description": "记录谁在何时如何干预系统，是追责、复盘和合规的重要基础。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-可用性",
      "strength": 7,
      "description": "关注有效性、效率和满意度，是 UCD 的核心评价维度。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-可用性测试",
      "strength": 7,
      "description": "通过任务测试发现流程、界面和内容中的真实障碍。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-可访问性",
      "strength": 7,
      "description": "确保不同能力用户都能使用，是用户中心设计的重要边界条件。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-用户研究",
      "strength": 7,
      "description": "UCD 的起点，用来理解用户目标、行为与痛点。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-设计系统",
      "strength": 7,
      "description": "把经过验证的组件、规范和模式沉淀为可复用资产。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-任务交接",
      "target": "node-回退策略",
      "strength": 7,
      "description": "把任务、状态和上下文交给另一个代理或人工，是回退链路的重要实现形式。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-任务交接",
      "target": "node-驾驭工程",
      "strength": 7,
      "description": "在代理之间或代理与人之间交接任务与上下文。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-仿真",
      "target": "node-可执行数字孪生",
      "strength": 7,
      "description": "在模型中推演系统行为、结果和约束的过程。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-优化",
      "target": "node-可执行数字孪生",
      "strength": 7,
      "description": "在多个可行方案中寻找更优解的计算过程。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-优雅降级",
      "target": "node-回退策略",
      "strength": 7,
      "description": "在功能缩水的前提下维持基本可用，是典型回退方式。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-假设验证",
      "target": "node-最小可行产品",
      "strength": 7,
      "description": "MVP 本质上是在验证问题、方案、用户行为或商业模式假设。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-停止生成",
      "target": "node-流式输出",
      "strength": 7,
      "description": "在模型尚未输出结束时主动中断生成过程的控制能力。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-公众参与",
      "target": "node-邻避现象",
      "strength": 7,
      "description": "降低信息不对称、提升信任和减少误判的核心治理机制。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-冗余",
      "target": "node-失败安全",
      "strength": 7,
      "description": "用多通道、多传感器或后备部件提高容错和安全切换能力。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-剪枝",
      "target": "node-模型蒸馏",
      "strength": 7,
      "description": "删除冗余权重、神经元或层的压缩方法，常在蒸馏后恢复性能。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-功能安全",
      "target": "node-失败安全",
      "strength": 7,
      "description": "通过安全功能在系统失效时维持可接受风险，是失败安全的重要制度化表达。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-单点故障",
      "target": "node-失败安全",
      "strength": 7,
      "description": "一个元件失效就可能造成危险后果，失败安全设计要优先识别它。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-原型",
      "target": "node-最小可行产品",
      "strength": 7,
      "description": "更偏交互或方案表达，未必能在真实场景中运行。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-数字孪生",
      "strength": 7,
      "description": "对真实对象、系统或流程进行持续映射和建模的数字化表示。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-可观测性",
      "target": "node-回退策略",
      "strength": 7,
      "description": "没有日志、指标和轨迹，就无法知道回退何时发生、是否有效。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-后台执行",
      "target": "node-感知延迟",
      "strength": 7,
      "description": "把长任务移到前台之外，减少用户被迫停留在等待界面。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-回滚",
      "target": "node-回退策略",
      "strength": 7,
      "description": "当错误写入已经发生时，把系统状态退回安全版本。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-故障转移",
      "strength": 7,
      "description": "切换到冗余实例或区域，偏基础设施层高可用。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-大型多人在线角色扮演游戏",
      "target": "node-持久世界",
      "strength": 7,
      "description": "最典型的持久世界应用形态，角色、经济和社交关系都会长期延续。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失效保安",
      "target": "node-失败安全",
      "strength": 7,
      "description": "失效后优先维持保全或防入侵状态，经常与失败安全并列比较。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失效保持运行",
      "target": "node-失败安全",
      "strength": 7,
      "description": "关键故障后先维持一段受控运行，再进入安全状态。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-安全状态",
      "strength": 7,
      "description": "系统在异常时应自动转入的目标状态，是理解失败安全的中心概念。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-故障容错",
      "strength": 7,
      "description": "系统在部件失效后仍继续运行，强调连续性而不只是不出危险。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-看门狗",
      "strength": 7,
      "description": "监测软件或控制回路是否失常，异常时触发复位、停机或安全切换。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-联锁",
      "strength": 7,
      "description": "通过条件约束阻止危险动作，是实现失败安全的常见机制。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-学生模型",
      "target": "node-模型蒸馏",
      "strength": 7,
      "description": "接受蒸馏训练的目标模型，通常更小、更快、更便宜。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-审计日志",
      "target": "node-护栏机制",
      "strength": 7,
      "description": "记录触发、处置和例外，支撑追责与复盘。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-开放世界",
      "target": "node-持久世界",
      "strength": 7,
      "description": "常被混淆的相近概念，重点在空间开放，不必然具有持久状态。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-微调",
      "target": "node-模型蒸馏",
      "strength": 7,
      "description": "让模型适配具体任务或风格的训练方法，常与蒸馏配合使用。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-推理行动框架",
      "strength": 7,
      "description": "把推理与行动结合，常用于需要调用工具的代理系统。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-搜索",
      "strength": 7,
      "description": "ToT 的底层思想之一，本质上是在状态空间里找更优路径。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-自洽采样",
      "strength": 7,
      "description": "对多条推理链进行投票，可与 ToT 的分支评估结合。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-感知延迟",
      "target": "node-首字时间",
      "strength": 7,
      "description": "生成式 AI 中衡量首个 token 到达的时间，直接影响“开始响应”的体感。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-提示注入",
      "strength": 7,
      "description": "利用文本操纵模型或代理执行非预期行为。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-越狱",
      "strength": 7,
      "description": "绕过系统限制，让模型输出本应拒绝的内容。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-持久世界",
      "target": "node-虚拟世界",
      "strength": 7,
      "description": "持久世界的上位概念之一，强调可居住、可互动的数字空间。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-持久世界",
      "target": "node-领域世界",
      "strength": 7,
      "description": "Unity 等平台中的实现术语，指长生命周期、可持续访问的世界实例。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-提示词工程",
      "target": "node-驾驭工程",
      "strength": 7,
      "description": "更聚焦提示词写法，范围小于驾驭工程。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-敏捷开发",
      "target": "node-敏捷短冲框架",
      "strength": 7,
      "description": "中文通常不硬译，直接写 Scrum；它用角色、事件和工件组织迭代交付。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-教师模型",
      "target": "node-模型蒸馏",
      "strength": 7,
      "description": "在蒸馏中提供监督信号的强模型，决定学生主要学习什么。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-早停",
      "strength": 7,
      "description": "根据验证集指标决定何时停止训练，抑制过拟合。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-时间切分",
      "strength": 7,
      "description": "按时间顺序划分训练、验证、测试，常用于时序预测。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-泛化",
      "strength": 7,
      "description": "模型在未见数据上的表现能力，是划分数据集要检验的核心。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-测试集",
      "strength": 7,
      "description": "用于开发后期的最终评估，检验真实泛化能力。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-训练集",
      "strength": 7,
      "description": "用于拟合模型参数，是模型学习的样本来源。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-过拟合",
      "strength": 7,
      "description": "模型记住训练样本细节，导致对新样本表现变差。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-数据集划分",
      "target": "node-验证集",
      "strength": 7,
      "description": "用于调参、选模型、早停和比较实验方案。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-智能体评测",
      "target": "node-驾驭工程",
      "strength": 7,
      "description": "用可复现评测检验智能体是否真的完成任务。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-测试版",
      "strength": 7,
      "description": "通常意味着产品更完整，开始扩大试用和修复稳定性问题。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-用户需求",
      "strength": 7,
      "description": "MVP 必须围绕真实需求设计，不能只围绕团队想做什么。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-软标签",
      "strength": 7,
      "description": "教师输出的概率分布，比单一正确答案包含更多类别关系信息。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-量化",
      "strength": 7,
      "description": "降低参数精度以减少显存和算力消耗，是另一类部署压缩手段。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-长连接",
      "strength": 7,
      "description": "连接建立后在一段时间内保持不断开，用于持续传输数据。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-环境影响评价",
      "target": "node-邻避现象",
      "strength": 7,
      "description": "项目落地前识别环境影响和开展公众参与的关键程序。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-程序正义",
      "target": "node-邻避现象",
      "strength": 7,
      "description": "公众是否被充分告知、听取和回应，往往决定邻避冲突的烈度。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-自洽采样",
      "target": "node-长链推理",
      "strength": 7,
      "description": "对同一问题生成多条推理链并比较结果的方法；它常用于提升 CoT 的可靠性。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-邻避主义",
      "target": "node-邻避现象",
      "strength": 7,
      "description": "由 NIMBY 派生出的名词，更强调一种持续性的排斥倾向或社会态度。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-邻避现象",
      "target": "node-风险感知",
      "strength": 7,
      "description": "居民对污染、安全、噪声和房价影响的主观判断，常比技术参数更能驱动反对。",
      "signals": [
        "explicit",
        "text_mention"
      ],
      "explicit": true
    },
    {
      "source": "node-kl散度",
      "target": "node-模型蒸馏",
      "strength": 6,
      "description": "比较教师与学生输出分布差异的常用损失函数。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-上下文工程",
      "strength": 6,
      "description": "围绕模型输入窗口持续组织、筛选和维护信息的工程实践；上下文压缩是其中的重要手段。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-位置偏置",
      "strength": 6,
      "description": "长上下文里，模型对不同位置的信息关注并不均匀；压缩常被用来提升关键信息密度。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-上下文压缩",
      "target": "node-注意力预算",
      "strength": 6,
      "description": "模型对上下文的有效关注能力可视为有限资源；上下文压缩本质上是在节约这部分预算。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-仿真环境",
      "strength": 6,
      "description": "可供训练和评估智能体的环境，世界模型可直接生成或近似替代它。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-合成数据",
      "strength": 6,
      "description": "用模型生成训练样本，世界模型常用于扩展机器人和自动驾驶数据。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-多模态感知",
      "strength": 6,
      "description": "融合视觉、语言和传感器输入，为世界模型提供更完整状态。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-模型预测控制",
      "strength": 6,
      "description": "先预测未来轨迹，再选择当前动作的控制方法，与世界模型天然契合。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-世界模型",
      "target": "node-潜在空间动力学",
      "strength": 6,
      "description": "在压缩表示中学习状态转移，是很多世界模型的技术核心。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-乐观界面",
      "target": "node-感知延迟",
      "strength": 6,
      "description": "先显示预期成功结果，再在后台确认，可显著降低体感等待。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-互操作性",
      "target": "node-持久世界",
      "strength": 6,
      "description": "多个世界之间共享身份、资产或数据的能力，是持久世界进一步扩展的重要方向。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-交互设计",
      "target": "node-以用户为中心的设计",
      "strength": 6,
      "description": "把需求转成可操作的流程、反馈和状态变化。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-产品市场匹配",
      "target": "node-最小可行产品",
      "strength": 6,
      "description": "MVP 常被用来寻找 PMF 的早期信号。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-产品待办列表",
      "target": "node-敏捷开发",
      "strength": 6,
      "description": "敏捷团队持续排序和切分工作的核心清单。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-人工监督",
      "strength": 6,
      "description": "更偏治理与职责配置，是人在回路的制度化表达。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-人机协同",
      "strength": 6,
      "description": "更宽的上位概念，人在回路是其中一种控制与分工方式。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-可解释性",
      "strength": 6,
      "description": "帮助人工理解系统为何给出某个结果，避免盲目采纳。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-基于人类反馈的强化学习",
      "strength": 6,
      "description": "通过人工偏好反馈优化模型，是训练阶段常见的人在回路方法。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-异常升级",
      "strength": 6,
      "description": "把低置信度或高风险样本送入人工处理的流程机制。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-置信度阈值",
      "strength": 6,
      "description": "常用来决定哪些结果自动通过，哪些结果转人工复核。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-人在回路",
      "target": "node-自动化偏误",
      "strength": 6,
      "description": "人过度依赖系统建议，是 HITL 设计必须重点防范的风险。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-信息架构",
      "strength": 6,
      "description": "决定信息如何组织与被找到，直接影响任务完成效率。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-参与式设计",
      "strength": 6,
      "description": "强调用户与利益相关方直接参与共创，和 UCD 有交叉但不完全等同。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-服务设计",
      "strength": 6,
      "description": "把界面外的流程、角色和触点纳入整体体验设计。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-会话制多人游戏",
      "target": "node-持久世界",
      "strength": 6,
      "description": "与持久世界相对，通常以单局匹配和局后重置为主。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-元宇宙",
      "target": "node-持久世界",
      "strength": 6,
      "description": "更宏观的社会技术叙事，通常把持久世界视为基础组成部分。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-内容审核",
      "target": "node-护栏机制",
      "strength": 6,
      "description": "对输入或输出做违规识别与处置。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-分块传输",
      "target": "node-流式输出",
      "strength": 6,
      "description": "HTTP 中按数据块持续发送响应内容的机制。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-分步推理",
      "target": "node-长链推理",
      "strength": 6,
      "description": "把问题按步骤逐一处理的推理方式；它是 CoT 的直观表述。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-制造执行系统",
      "target": "node-可执行数字孪生",
      "strength": 6,
      "description": "面向生产执行过程的制造执行系统。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-刷新策略",
      "target": "node-流式输出",
      "strength": 6,
      "description": "服务端决定何时把缓冲内容立即发送出去的策略。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-实时数据",
      "strength": 6,
      "description": "随时间持续更新、可用于反映当前状态的数据。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-控制指令",
      "strength": 6,
      "description": "发送到设备或系统端、用于触发动作的执行命令。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-监控与数据采集系统",
      "strength": 6,
      "description": "用于监控和控制工业现场设备的系统架构。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-边缘计算",
      "strength": 6,
      "description": "在靠近现场设备的位置完成部分数据处理与响应。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-预测性维护",
      "strength": 6,
      "description": "根据状态预测故障并提前安排维护的方式。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-合成数据",
      "target": "node-模型蒸馏",
      "strength": 6,
      "description": "由模型自动生成的训练样本，常是蒸馏数据集的重要来源。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-断路器",
      "strength": 6,
      "description": "检测持续失败后临时熔断，防止系统在坏路径上反复消耗。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-智能体评测",
      "strength": 6,
      "description": "用可复现评测验证回退触发是否合理、回退结果是否更安全。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-回退策略",
      "target": "node-重试策略",
      "strength": 6,
      "description": "处理瞬时故障的第一层手段，但不等于真正回退。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-回顾会议",
      "target": "node-敏捷开发",
      "strength": 6,
      "description": "定期检查团队协作、流程和工程实践，推动持续改进。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-土地利用冲突",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "设施选址、用途转换与社区预期之间的冲突，是邻避的常见上位问题。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-多智能体",
      "target": "node-思维树",
      "strength": 6,
      "description": "可把不同分支交给不同代理并行探索。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-失效模式与影响分析",
      "target": "node-失败安全",
      "strength": 6,
      "description": "系统化识别失效模式、后果与控制措施的方法，常用于前期设计。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-安全完整性等级",
      "strength": 6,
      "description": "IEC 61508 体系中衡量安全功能可靠性的等级指标。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-失败安全",
      "target": "node-性能等级",
      "strength": 6,
      "description": "ISO 13849 体系中用于评价机械安全控制系统风险降低能力的等级。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-安全对齐",
      "target": "node-护栏机制",
      "strength": 6,
      "description": "让模型行为更接近预期目标与安全边界。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-实时用户监测",
      "target": "node-感知延迟",
      "strength": 6,
      "description": "从真实用户侧测量交互性能，而不是只看实验室指标。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-小语言模型",
      "target": "node-模型蒸馏",
      "strength": 6,
      "description": "参数更少、成本更低的模型形态，是蒸馏最常见的落地方向之一。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-少样本长链推理",
      "target": "node-长链推理",
      "strength": 6,
      "description": "先给出若干带推理过程的示例再让模型作答；它常用于稳定激活 CoT 能力。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-局部不受欢迎土地用途",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "城市规划中与邻避高度相关的术语，强调土地用途本身的不受欢迎性。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-工具使用",
      "target": "node-驾驭工程",
      "strength": 6,
      "description": "模型调用外部系统的能力，需要由驾驭工程加上边界与规则。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-开发运维一体化",
      "target": "node-敏捷开发",
      "strength": 6,
      "description": "把开发、测试、部署和运维连成闭环，补上敏捷“交付到运行”的最后一段。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-思维图",
      "target": "node-思维树",
      "strength": 6,
      "description": "比树更一般的推理结构，允许更复杂的节点关系。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-思维树",
      "target": "node-智能体式ai",
      "strength": 6,
      "description": "把推理、工具、记忆和行动串成系统，ToT 可作为其中的推理模块。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-感知延迟",
      "target": "node-进度指示器",
      "strength": 6,
      "description": "把不可见计算转成可见状态，帮助用户理解等待。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-感知延迟",
      "target": "node-首次输入延迟",
      "strength": 6,
      "description": "较早期的交互响应指标，已被 INP 取代。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-数字水印",
      "strength": 6,
      "description": "为生成内容增加可识别或可追溯标记。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-权限控制",
      "strength": 6,
      "description": "决定模型能访问什么工具、数据与动作。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-模型卡",
      "strength": 6,
      "description": "披露模型能力、限制、风险和适用边界。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-红队测试",
      "strength": 6,
      "description": "用对抗性方法检验护栏是否会被突破。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-护栏机制",
      "target": "node-风险评估",
      "strength": 6,
      "description": "决定哪些场景必须加严护栏。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-持久世界",
      "target": "node-数字孪生",
      "strength": 6,
      "description": "与现实对象同步的数字映射，若进一步支持多人长期交互，也可能表现出持久世界特征。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-持久世界",
      "target": "node-服务器分片",
      "strength": 6,
      "description": "大型在线世界常用的分片概念，不同 shard 可以承载不同持久状态。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-持久世界",
      "target": "node-状态持久化",
      "strength": 6,
      "description": "数据库与服务端设计中的核心能力，是持久世界成立的技术前提。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-持续集成",
      "target": "node-敏捷开发",
      "strength": 6,
      "description": "频繁合并代码并自动验证，是敏捷团队保持小步快跑的基础设施。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-推理蒸馏",
      "target": "node-模型蒸馏",
      "strength": 6,
      "description": "把强推理模型的步骤模式或偏好迁移到小模型的蒸馏实践。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-推理轨迹",
      "target": "node-长链推理",
      "strength": 6,
      "description": "模型在求解时形成的中间推理轨迹；CoT 本质上就是一种 reasoning trace。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-提示词方法",
      "target": "node-长链推理",
      "strength": 6,
      "description": "通过提示语引导模型输出的方式；CoT 常通过特定 prompting 被显式触发。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-操作手册",
      "target": "node-驾驭工程",
      "strength": 6,
      "description": "把执行规则、异常处理和升级路径写成可操作规范。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-敏捷开发",
      "target": "node-用户故事",
      "strength": 6,
      "description": "用用户价值描述需求，便于团队拆分、估算和排序。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-智能体编排",
      "target": "node-驾驭工程",
      "strength": 6,
      "description": "强调多步骤或多代理调度，是驾驭工程的重要组成。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-概念验证",
      "strength": 6,
      "description": "更偏技术可行性验证，常发生在 MVP 之前。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-最小可行产品",
      "target": "node-阿尔法版本",
      "strength": 6,
      "description": "常用于较小范围内试做和内部验证，可能先于或重叠于 MVP。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-温度缩放",
      "strength": 6,
      "description": "调节输出分布平滑程度的技术，常用于增强蒸馏信号。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-状态同步",
      "strength": 6,
      "description": "前后端对生成进度、完成状态和异常状态保持一致。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-结束标记",
      "strength": 6,
      "description": "用于说明流式响应已经完成的信号。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-背压",
      "strength": 6,
      "description": "接收方处理速度跟不上发送速度时的流量控制问题。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-连接保持",
      "strength": 6,
      "description": "在一次会话中维持连接持续可用的机制。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-流式输出",
      "target": "node-首字节时间",
      "strength": 6,
      "description": "从发起请求到收到首个响应字节之间的时间。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-环境正义",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "关注污染和负担是否不成比例地压在弱势社区身上。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-社会稳定风险评估",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "重大项目常用的前置评估工具，用于识别群体性冲突风险。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-社区收益协议",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "通过补偿、就业、基金或公共服务分享项目收益的安排。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-调用追踪",
      "target": "node-驾驭工程",
      "strength": 6,
      "description": "记录调用链和运行轨迹，便于复盘、调试和审计。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-邻利主义",
      "target": "node-邻避现象",
      "strength": 6,
      "description": "与邻避相对，主张以更公平机制接受住房或必要设施建设。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-邻避现象",
      "target": "node-邻避设施",
      "strength": 6,
      "description": "最容易触发周边反对的设施类型，是邻避现象的直接对象。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-长链推理",
      "target": "node-零样本长链推理",
      "strength": 6,
      "description": "不给示例、只要求模型分步思考的方式； CoT 的一种轻量用法。",
      "signals": [
        "explicit"
      ],
      "explicit": true
    },
    {
      "source": "node-测试时计算",
      "target": "node-自洽采样",
      "strength": 5,
      "description": "是推理增强、树搜索和自洽采样的重要背景概念。",
      "signals": [
        "curated_expansion",
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-蒙特卡洛树搜索",
      "target": "node-规划",
      "strength": 5,
      "description": "适合连接树状推理、规划与世界模型中的探索式搜索。",
      "signals": [
        "curated_expansion",
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文压缩",
      "target": "node-记忆管理",
      "strength": 4,
      "description": "适合作为上下文压缩、上下文工程和智能体之间的连接词。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文压缩",
      "target": "node-长上下文建模",
      "strength": 4,
      "description": "是上下文压缩和推理能力提升的重要外延概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文工程",
      "target": "node-提示缓存",
      "strength": 4,
      "description": "与上下文压缩、流式输出和上下文工程密切相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文工程",
      "target": "node-检索增强生成",
      "strength": 4,
      "description": "是上下文工程和记忆管理的重要应用方向。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文工程",
      "target": "node-记忆管理",
      "strength": 4,
      "description": "适合作为上下文压缩、上下文工程和智能体之间的连接词。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文工程",
      "target": "node-长上下文建模",
      "strength": 4,
      "description": "是上下文压缩和推理能力提升的重要外延概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-仿真到现实迁移",
      "strength": 4,
      "description": "连接世界模型、具身智能与数字孪生的落地链路。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-传感器融合",
      "strength": 4,
      "description": "为世界模型和具身系统提供更可靠的输入基础。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-可执行数字孪生",
      "strength": 4,
      "description": "共享相关词：仿真到现实迁移、传感器融合、数字孪生",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-域随机化",
      "strength": 4,
      "description": "常作为 Sim2Real 和具身智能训练的关键手段。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-状态估计",
      "strength": 4,
      "description": "是数字孪生、具身控制和世界模型的重要底层能力。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-蒙特卡洛树搜索",
      "strength": 4,
      "description": "适合连接树状推理、规划与世界模型中的探索式搜索。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-轨迹规划",
      "strength": 4,
      "description": "常见于具身智能和闭环决策系统。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-运动规划",
      "strength": 4,
      "description": "把世界模型的预测能力转成物理行动方案。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-闭环控制",
      "strength": 4,
      "description": "是可执行数字孪生和具身智能进入真实运行环节的关键。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-鲁棒性",
      "strength": 4,
      "description": "适合连接模型能力评估、世界模型和控制系统安全。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-交互设计",
      "target": "node-双钻模型",
      "strength": 4,
      "description": "适合补足以用户为中心设计和服务设计的结构方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-交互设计",
      "target": "node-服务蓝图",
      "strength": 4,
      "description": "帮助把服务设计与具体流程和触点连接起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-交互设计",
      "target": "node-设计思维",
      "strength": 4,
      "description": "是用户中心设计、原型和敏捷协作的重要桥梁概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-交叉验证",
      "target": "node-模型蒸馏",
      "strength": 4,
      "description": "是数据划分与模型评估之间的重要桥梁。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-敏捷开发",
      "strength": 4,
      "description": "是 MVP 和精益创业常指向的阶段性目标。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-最小可行产品",
      "strength": 4,
      "description": "是 MVP 和精益创业常指向的阶段性目标。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-升级机制",
      "strength": 4,
      "description": "是人在回路和高风险智能体系统的核心治理动作。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-失败安全",
      "strength": 4,
      "description": "适合补足智能体执行和控制系统中的风险治理视角。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-委派",
      "strength": 4,
      "description": "是智能体系统和驾驭工程中的高频结构。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-审批策略",
      "strength": 4,
      "description": "与人在回路、护栏机制和任务交接直接相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-双钻模型",
      "strength": 4,
      "description": "适合补足以用户为中心设计和服务设计的结构方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-服务蓝图",
      "strength": 4,
      "description": "帮助把服务设计与具体流程和触点连接起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-设计思维",
      "strength": 4,
      "description": "是用户中心设计、原型和敏捷协作的重要桥梁概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-任务分解",
      "target": "node-智能体",
      "strength": 4,
      "description": "连接长链推理、智能体执行与工程编排。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-任务分解",
      "target": "node-长链推理",
      "strength": 4,
      "description": "连接长链推理、智能体执行与工程编排。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-任务分解",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "连接长链推理、智能体执行与工程编排。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真",
      "target": "node-域随机化",
      "strength": 4,
      "description": "常作为 Sim2Real 和具身智能训练的关键手段。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-具身智能",
      "strength": 4,
      "description": "连接世界模型、具身智能与数字孪生的落地链路。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-可执行数字孪生",
      "strength": 4,
      "description": "连接世界模型、具身智能与数字孪生的落地链路。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-具身智能",
      "strength": 4,
      "description": "为世界模型和具身系统提供更可靠的输入基础。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-可执行数字孪生",
      "strength": 4,
      "description": "为世界模型和具身系统提供更可靠的输入基础。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-具身智能",
      "target": "node-域随机化",
      "strength": 4,
      "description": "常作为 Sim2Real 和具身智能训练的关键手段。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-具身智能",
      "target": "node-状态估计",
      "strength": 4,
      "description": "是数字孪生、具身控制和世界模型的重要底层能力。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-具身智能",
      "target": "node-轨迹规划",
      "strength": 4,
      "description": "常见于具身智能和闭环决策系统。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-具身智能",
      "target": "node-运动规划",
      "strength": 4,
      "description": "把世界模型的预测能力转成物理行动方案。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-具身智能",
      "target": "node-闭环控制",
      "strength": 4,
      "description": "是可执行数字孪生和具身智能进入真实运行环节的关键。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-升级机制",
      "target": "node-智能体",
      "strength": 4,
      "description": "是人在回路和高风险智能体系统的核心治理动作。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-升级机制",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "是人在回路和高风险智能体系统的核心治理动作。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-原型",
      "target": "node-设计思维",
      "strength": 4,
      "description": "是用户中心设计、原型和敏捷协作的重要桥梁概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-双钻模型",
      "target": "node-服务设计",
      "strength": 4,
      "description": "适合补足以用户为中心设计和服务设计的结构方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-状态估计",
      "strength": 4,
      "description": "是数字孪生、具身控制和世界模型的重要底层能力。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-可执行数字孪生",
      "target": "node-鲁棒性",
      "strength": 4,
      "description": "适合连接模型能力评估、世界模型和控制系统安全。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-可观测性",
      "target": "node-流式输出",
      "strength": 4,
      "description": "把流式输出、调用追踪和智能体运行监控串联起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-可观测性",
      "target": "node-调用追踪",
      "strength": 4,
      "description": "把流式输出、调用追踪和智能体运行监控串联起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-可观测性",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "把流式输出、调用追踪和智能体运行监控串联起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-启发式搜索",
      "target": "node-规划",
      "strength": 4,
      "description": "是贪心搜索、最佳优先搜索等方法的共同上位概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-启发式搜索",
      "target": "node-贪心搜索",
      "strength": 4,
      "description": "是贪心搜索、最佳优先搜索等方法的共同上位概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-回退策略",
      "target": "node-流式输出",
      "strength": 4,
      "description": "是稳定智能体系统和交互系统的重要保护层。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-数据集划分",
      "strength": 4,
      "description": "连接数据集划分、评测体系和模型比较。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-智能体评测",
      "strength": 4,
      "description": "连接数据集划分、评测体系和模型比较。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-模型蒸馏",
      "strength": 4,
      "description": "连接数据集划分、评测体系和模型比较。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-失败安全",
      "target": "node-护栏机制",
      "strength": 4,
      "description": "适合补足智能体执行和控制系统中的风险治理视角。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-失败安全",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "适合补足智能体执行和控制系统中的风险治理视角。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-委派",
      "target": "node-智能体",
      "strength": 4,
      "description": "是智能体系统和驾驭工程中的高频结构。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-委派",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "是智能体系统和驾驭工程中的高频结构。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-审批策略",
      "target": "node-护栏机制",
      "strength": 4,
      "description": "与人在回路、护栏机制和任务交接直接相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-审批策略",
      "target": "node-驾驭工程",
      "strength": 4,
      "description": "与人在回路、护栏机制和任务交接直接相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-开发运维一体化",
      "target": "node-持续交付",
      "strength": 4,
      "description": "连接敏捷开发、开发运维一体化和产品验证节奏。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-搜索空间",
      "strength": 4,
      "description": "决定推理与规划问题的复杂度边界。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-最佳优先搜索",
      "strength": 4,
      "description": "强调优先扩展最有希望的候选，与推理搜索框架关系紧密。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-测试时计算",
      "strength": 4,
      "description": "是推理增强、树搜索和自洽采样的重要背景概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-自我反思",
      "strength": 4,
      "description": "和长链推理、智能体执行及多轮修正密切相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-蒙特卡洛树搜索",
      "strength": 4,
      "description": "适合连接树状推理、规划与世界模型中的探索式搜索。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-贪心搜索",
      "strength": 4,
      "description": "共享相关词：启发式搜索、搜索空间、最佳优先搜索",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-过程监督",
      "strength": 4,
      "description": "直接关联长链推理、树状推理和蒸馏类方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-验证器模型",
      "strength": 4,
      "description": "常与多路径推理和搜索式推理配合使用。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-持续交付",
      "target": "node-最小可行产品",
      "strength": 4,
      "description": "连接敏捷开发、开发运维一体化和产品验证节奏。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-提示缓存",
      "target": "node-流式输出",
      "strength": 4,
      "description": "与上下文压缩、流式输出和上下文工程密切相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-提示词工程",
      "target": "node-检索增强生成",
      "strength": 4,
      "description": "是上下文工程和记忆管理的重要应用方向。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-搜索空间",
      "target": "node-规划",
      "strength": 4,
      "description": "决定推理与规划问题的复杂度边界。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-搜索空间",
      "target": "node-贪心搜索",
      "strength": 4,
      "description": "决定推理与规划问题的复杂度边界。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-敏捷开发",
      "target": "node-精益创业",
      "strength": 4,
      "description": "是最小可行产品背后的方法论来源。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-敏捷开发",
      "target": "node-验证式学习",
      "strength": 4,
      "description": "与 MVP、敏捷迭代和假设验证高度相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-数据泄漏",
      "target": "node-模型蒸馏",
      "strength": 4,
      "description": "是数据集划分中最关键的质量风险之一。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-数据集划分",
      "target": "node-校准",
      "strength": 4,
      "description": "是数据评估、蒸馏和高风险系统可信度的重要连接词。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-数据集划分",
      "target": "node-模型蒸馏",
      "strength": 4,
      "description": "共享相关词：交叉验证、基准测试、数据泄漏",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-数据集划分",
      "target": "node-误差分析",
      "strength": 4,
      "description": "是数据集划分、模型蒸馏和评测迭代中的关键环节。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-智能体",
      "target": "node-自我反思",
      "strength": 4,
      "description": "和长链推理、智能体执行及多轮修正密切相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-智能体",
      "target": "node-记忆管理",
      "strength": 4,
      "description": "适合作为上下文压缩、上下文工程和智能体之间的连接词。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-最佳优先搜索",
      "target": "node-规划",
      "strength": 4,
      "description": "强调优先扩展最有希望的候选，与推理搜索框架关系紧密。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-最佳优先搜索",
      "target": "node-贪心搜索",
      "strength": 4,
      "description": "强调优先扩展最有希望的候选，与推理搜索框架关系紧密。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-最小可行产品",
      "target": "node-极限编程",
      "strength": 4,
      "description": "补足敏捷开发中更偏工程实践的一面。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-最小可行产品",
      "target": "node-看板",
      "strength": 4,
      "description": "与敏捷开发、持续交付和流程改进天然相连。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-服务蓝图",
      "target": "node-服务设计",
      "strength": 4,
      "description": "帮助把服务设计与具体流程和触点连接起来。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-贪心搜索",
      "strength": 4,
      "description": "用于在多分支候选中做受限扩展，介于贪心与全搜索之间。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-长链推理",
      "strength": 4,
      "description": "用于在多分支候选中做受限扩展，介于贪心与全搜索之间。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-校准",
      "target": "node-模型蒸馏",
      "strength": 4,
      "description": "是数据评估、蒸馏和高风险系统可信度的重要连接词。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-误差分析",
      "strength": 4,
      "description": "是数据集划分、模型蒸馏和评测迭代中的关键环节。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-过程监督",
      "strength": 4,
      "description": "直接关联长链推理、树状推理和蒸馏类方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-验证器模型",
      "strength": 4,
      "description": "常与多路径推理和搜索式推理配合使用。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-鲁棒性",
      "strength": 4,
      "description": "适合连接模型能力评估、世界模型和控制系统安全。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-测试时计算",
      "target": "node-长链推理",
      "strength": 4,
      "description": "是推理增强、树搜索和自洽采样的重要背景概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-自我反思",
      "target": "node-长链推理",
      "strength": 4,
      "description": "和长链推理、智能体执行及多轮修正密切相关。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-规划",
      "target": "node-轨迹规划",
      "strength": 4,
      "description": "常见于具身智能和闭环决策系统。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-规划",
      "target": "node-运动规划",
      "strength": 4,
      "description": "把世界模型的预测能力转成物理行动方案。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-过程监督",
      "target": "node-长链推理",
      "strength": 4,
      "description": "直接关联长链推理、树状推理和蒸馏类方法。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-长上下文建模",
      "target": "node-长链推理",
      "strength": 4,
      "description": "是上下文压缩和推理能力提升的重要外延概念。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-长链推理",
      "target": "node-验证器模型",
      "strength": 4,
      "description": "常与多路径推理和搜索式推理配合使用。",
      "signals": [
        "curated_expansion"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文压缩",
      "target": "node-优化",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-上下文压缩",
      "target": "node-可解释性",
      "strength": 3,
      "description": "正文提及：可解释性",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-仿真",
      "strength": 3,
      "description": "正文提及：仿真",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-思维树",
      "strength": 3,
      "description": "共享相关词：蒙特卡洛树搜索、规划",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-模型蒸馏",
      "strength": 3,
      "description": "共享相关词：合成数据、鲁棒性",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-世界模型",
      "target": "node-看板",
      "strength": 3,
      "description": "正文提及：看板",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-优化",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-人在回路",
      "target": "node-内容审核",
      "strength": 3,
      "description": "正文提及：内容审核",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-优化",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-以用户为中心的设计",
      "target": "node-原型",
      "strength": 3,
      "description": "正文提及：原型",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-优化",
      "target": "node-感知延迟",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-优化",
      "target": "node-模型蒸馏",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-优化",
      "target": "node-邻避现象",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-优化",
      "target": "node-驾驭工程",
      "strength": 3,
      "description": "正文提及：优化",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-冗余",
      "target": "node-回退策略",
      "strength": 3,
      "description": "正文提及：冗余",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-冗余",
      "target": "node-数据中心",
      "strength": 3,
      "description": "正文提及：冗余",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-冗余",
      "target": "node-模型蒸馏",
      "strength": 3,
      "description": "正文提及：冗余",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-分步推理",
      "target": "node-思维树",
      "strength": 3,
      "description": "正文提及：分步推理",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-剪枝",
      "target": "node-思维树",
      "strength": 3,
      "description": "正文提及：剪枝",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-原型",
      "target": "node-氛围编程",
      "strength": 3,
      "description": "正文提及：原型",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-可用性",
      "target": "node-最小可行产品",
      "strength": 3,
      "description": "正文提及：可用性",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-可解释性",
      "target": "node-感知延迟",
      "strength": 3,
      "description": "正文提及：可解释性",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-可解释性",
      "target": "node-护栏机制",
      "strength": 3,
      "description": "正文提及：可解释性",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-可解释性",
      "target": "node-长链推理",
      "strength": 3,
      "description": "正文提及：可解释性",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-回滚",
      "target": "node-持久世界",
      "strength": 3,
      "description": "正文提及：回滚",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-回退策略",
      "target": "node-智能体",
      "strength": 3,
      "description": "正文提及：智能体",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-工具使用",
      "target": "node-思维树",
      "strength": 3,
      "description": "正文提及：工具使用",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-思维树",
      "target": "node-模型蒸馏",
      "strength": 3,
      "description": "共享相关词：过程监督、验证器模型",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-感知延迟",
      "target": "node-智能体",
      "strength": 3,
      "description": "正文提及：智能体",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-感知延迟",
      "target": "node-规划",
      "strength": 3,
      "description": "正文提及：规划",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-推理轨迹",
      "target": "node-模型蒸馏",
      "strength": 3,
      "description": "正文提及：推理轨迹",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-搜索",
      "target": "node-贪心搜索",
      "strength": 3,
      "description": "正文提及：搜索",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-敏捷开发",
      "target": "node-规划",
      "strength": 3,
      "description": "正文提及：规划",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-智能体",
      "target": "node-驾驭工程",
      "strength": 3,
      "description": "正文提及：智能体",
      "signals": [
        "text_mention"
      ],
      "explicit": false
    },
    {
      "source": "node-模型蒸馏",
      "target": "node-长链推理",
      "strength": 3,
      "description": "共享相关词：过程监督、验证器模型",
      "signals": [
        "shared_related_terms"
      ],
      "explicit": false
    },
    {
      "source": "node-过程监督",
      "target": "node-验证器模型",
      "strength": 3,
      "description": "共同出现在：思维树、模型蒸馏、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-交叉验证",
      "target": "node-基准测试",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-交叉验证",
      "target": "node-数据泄漏",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-交叉验证",
      "target": "node-校准",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-交叉验证",
      "target": "node-误差分析",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-持续交付",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-极限编程",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-看板",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-精益创业",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-产品市场契合",
      "target": "node-验证式学习",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-任务交接",
      "target": "node-可观测性",
      "strength": 2,
      "description": "共同出现在：回退策略、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-任务交接",
      "target": "node-智能体评测",
      "strength": 2,
      "description": "共同出现在：回退策略、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-传感器融合",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-数字孪生",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-状态估计",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-闭环控制",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-仿真到现实迁移",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-数字孪生",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-状态估计",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-闭环控制",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-传感器融合",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-升级机制",
      "target": "node-委派",
      "strength": 2,
      "description": "共同出现在：人在回路、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-升级机制",
      "target": "node-审批策略",
      "strength": 2,
      "description": "共同出现在：人在回路、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-可观测性",
      "target": "node-智能体评测",
      "strength": 2,
      "description": "共同出现在：回退策略、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-合成数据",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-启发式搜索",
      "target": "node-搜索空间",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-启发式搜索",
      "target": "node-最佳优先搜索",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-启发式搜索",
      "target": "node-束搜索",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-数据泄漏",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-校准",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-基准测试",
      "target": "node-误差分析",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-委派",
      "target": "node-审批策略",
      "strength": 2,
      "description": "共同出现在：人在回路、驾驭工程",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-审批策略",
      "target": "node-审计日志",
      "strength": 2,
      "description": "共同出现在：人在回路、护栏机制",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-持续交付",
      "target": "node-极限编程",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-持续交付",
      "target": "node-看板",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-持续交付",
      "target": "node-精益创业",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-持续交付",
      "target": "node-验证式学习",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-搜索空间",
      "target": "node-最佳优先搜索",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-搜索空间",
      "target": "node-束搜索",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-数字孪生",
      "target": "node-状态估计",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-数字孪生",
      "target": "node-闭环控制",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-数字孪生",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-数据泄漏",
      "target": "node-校准",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-数据泄漏",
      "target": "node-误差分析",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-最佳优先搜索",
      "target": "node-束搜索",
      "strength": 2,
      "description": "共同出现在：思维树、贪心搜索",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-测试时计算",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-自我反思",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-自洽采样",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-规划",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-过程监督",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-束搜索",
      "target": "node-验证器模型",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-极限编程",
      "target": "node-看板",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-极限编程",
      "target": "node-精益创业",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-极限编程",
      "target": "node-验证式学习",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-校准",
      "target": "node-误差分析",
      "strength": 2,
      "description": "共同出现在：数据集划分、模型蒸馏",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-测试时计算",
      "target": "node-自我反思",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-测试时计算",
      "target": "node-规划",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-测试时计算",
      "target": "node-过程监督",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-测试时计算",
      "target": "node-验证器模型",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-状态估计",
      "target": "node-闭环控制",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-状态估计",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-看板",
      "target": "node-精益创业",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-看板",
      "target": "node-验证式学习",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-精益创业",
      "target": "node-验证式学习",
      "strength": 2,
      "description": "共同出现在：敏捷开发、最小可行产品",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自我反思",
      "target": "node-自洽采样",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自我反思",
      "target": "node-规划",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自我反思",
      "target": "node-过程监督",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自我反思",
      "target": "node-验证器模型",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自洽采样",
      "target": "node-规划",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自洽采样",
      "target": "node-过程监督",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-自洽采样",
      "target": "node-验证器模型",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-规划",
      "target": "node-过程监督",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-规划",
      "target": "node-验证器模型",
      "strength": 2,
      "description": "共同出现在：思维树、长链推理",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    },
    {
      "source": "node-闭环控制",
      "target": "node-鲁棒性",
      "strength": 2,
      "description": "共同出现在：世界模型、可执行数字孪生",
      "signals": [
        "shared_themes"
      ],
      "explicit": false
    }
  ]
};
