from __future__ import annotations

import json
import re
from collections import defaultdict
from itertools import combinations
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = Path(__file__).resolve().parent
SECTION_KEYWORDS = ("相关联词条", "相关名词", "相关专业术语")
CJK_RE = re.compile(r"[\u3400-\u9FFF]")
LATIN_RE = re.compile(r"[A-Za-z]")
PAREN_RE = re.compile(r"^(?P<base>.+?)\s*[（(](?P<paren>[^()（）]+)[)）]\s*$")
DATE_PREFIX_RE = re.compile(r"^\d{8}\s*")
NON_WORD_RE = re.compile(r"[^0-9A-Za-z\u3400-\u9FFF]+")
MD_RE = re.compile(r"[*_`#]")
SHORT_EN_RE = re.compile(r"[（(]([A-Za-z][A-Za-z0-9/+&.\-]{1,18})[)）]")
ENGLISH_OVERRIDES = {
    "仿真环境": "Simulation Environment",
    "具身智能": "Embodied Intelligence",
    "反事实推演": "Counterfactual Reasoning",
    "多模态感知": "Multimodal Perception",
    "智能体": "Agent",
    "模型预测控制": "Model Predictive Control",
    "潜在空间动力学": "Latent Space Dynamics",
}
CANONICAL_TERM_DEFS = [
    {"label": "氛围编程", "english": "Vibe Coding", "aliases": ["Vibe Coding", "VibeCoding"]},
    {"label": "可访问性", "english": "Accessibility", "aliases": ["Accessibility"]},
    {"label": "智能体评测", "english": "Agent Evals", "aliases": ["Agent Evals", "Agent Evaluation"]},
    {"label": "智能体编排", "english": "Agent Orchestration", "aliases": ["Agent Orchestration"]},
    {"label": "智能体式AI", "english": "Agentic AI", "aliases": ["Agentic AI"]},
    {"label": "上下文工程", "english": "Context Engineering", "aliases": ["Context Engineering"]},
    {"label": "设计系统", "english": "Design System", "aliases": ["Design System"]},
    {"label": "开发运维一体化", "english": "DevOps", "aliases": ["DevOps"]},
    {"label": "护栏机制", "english": "Guardrails", "aliases": ["Guardrails"]},
    {"label": "任务交接", "english": "Handoff", "aliases": ["Handoff"]},
    {
        "label": "以用户为中心的设计",
        "english": "User-Centered Design",
        "aliases": ["Human-Centred Design", "Human-Centered Design", "User-Centered Design", "User Centered Design"],
    },
    {"label": "信息架构", "english": "Information Architecture", "aliases": ["Information Architecture"]},
    {"label": "交互设计", "english": "Interaction Design", "aliases": ["Interaction Design"]},
    {"label": "制造执行系统", "english": "MES", "aliases": ["MES"]},
    {"label": "参与式设计", "english": "Participatory Design", "aliases": ["Participatory Design"]},
    {"label": "提示词工程", "english": "Prompt Engineering", "aliases": ["Prompt Engineering"]},
    {"label": "推理-行动框架", "english": "ReAct", "aliases": ["ReAct"]},
    {"label": "操作手册", "english": "Runbook", "aliases": ["Runbook"]},
    {"label": "监控与数据采集系统", "english": "SCADA", "aliases": ["SCADA"]},
    {"label": "敏捷短冲框架", "english": "Scrum", "aliases": ["Scrum"]},
    {"label": "服务设计", "english": "Service Design", "aliases": ["Service Design"]},
    {"label": "工具使用", "english": "Tool Use", "aliases": ["Tool Use"]},
    {"label": "调用追踪", "english": "Tracing", "aliases": ["Tracing"]},
    {"label": "可用性", "english": "Usability", "aliases": ["Usability"]},
    {"label": "可用性测试", "english": "Usability Testing", "aliases": ["Usability Testing"]},
    {"label": "用户研究", "english": "User Research", "aliases": ["User Research"]},
]
CURATED_EXPANSION_TERMS = [
    {"label": "束搜索", "english": "Beam Search", "description": "在多条候选路径中保留前若干最优分支的搜索策略。", "relation": "用于在多分支候选中做受限扩展，介于贪心与全搜索之间。", "anchors": ["贪心搜索", "思维树", "长链推理"]},
    {"label": "最佳优先搜索", "english": "Best-First Search", "description": "按启发式评分快速扩展最有希望节点的搜索方法。", "relation": "强调优先扩展最有希望的候选，与推理搜索框架关系紧密。", "anchors": ["贪心搜索", "思维树", "规划"]},
    {"label": "蒙特卡洛树搜索", "english": "Monte Carlo Tree Search", "description": "结合采样与树搜索的经典规划方法。", "relation": "适合连接树状推理、规划与世界模型中的探索式搜索。", "anchors": ["思维树", "规划", "世界模型"]},
    {"label": "启发式搜索", "english": "Heuristic Search", "description": "依赖启发式函数缩小搜索空间的求解思路。", "relation": "是贪心搜索、最佳优先搜索等方法的共同上位概念。", "anchors": ["贪心搜索", "思维树", "规划"]},
    {"label": "搜索空间", "english": "Search Space", "description": "问题所有候选状态与路径构成的空间。", "relation": "决定推理与规划问题的复杂度边界。", "anchors": ["贪心搜索", "思维树", "规划"]},
    {"label": "过程监督", "english": "Process Supervision", "description": "对中间推理过程而非仅最终结果进行监督。", "relation": "直接关联长链推理、树状推理和蒸馏类方法。", "anchors": ["长链推理", "思维树", "模型蒸馏"]},
    {"label": "验证器模型", "english": "Verifier Model", "description": "专门用于评估候选解或中间推理质量的模型。", "relation": "常与多路径推理和搜索式推理配合使用。", "anchors": ["长链推理", "思维树", "模型蒸馏"]},
    {"label": "自我反思", "english": "Self-Reflection", "description": "模型对自身中间结果进行回看、修正与再判断。", "relation": "和长链推理、智能体执行及多轮修正密切相关。", "anchors": ["长链推理", "思维树", "智能体"]},
    {"label": "测试时计算", "english": "Test-Time Compute", "description": "在推理阶段增加搜索、采样或验证计算以提升结果质量。", "relation": "是推理增强、树搜索和自洽采样的重要背景概念。", "anchors": ["长链推理", "思维树", "自洽采样"]},
    {"label": "仿真到现实迁移", "english": "Sim2Real", "description": "把仿真环境中的学习结果迁移到真实系统中的过程。", "relation": "连接世界模型、具身智能与数字孪生的落地链路。", "anchors": ["世界模型", "具身智能", "可执行数字孪生"]},
    {"label": "闭环控制", "english": "Closed-Loop Control", "description": "根据反馈持续调整动作与参数的控制方式。", "relation": "是可执行数字孪生和具身智能进入真实运行环节的关键。", "anchors": ["可执行数字孪生", "世界模型", "具身智能"]},
    {"label": "运动规划", "english": "Motion Planning", "description": "为机器人或执行体规划可行动作路径。", "relation": "把世界模型的预测能力转成物理行动方案。", "anchors": ["具身智能", "世界模型", "规划"]},
    {"label": "轨迹规划", "english": "Trajectory Planning", "description": "面向连续动作和时序约束的路径规划。", "relation": "常见于具身智能和闭环决策系统。", "anchors": ["具身智能", "世界模型", "规划"]},
    {"label": "传感器融合", "english": "Sensor Fusion", "description": "综合多种传感器信息形成更稳定环境表征的方法。", "relation": "为世界模型和具身系统提供更可靠的输入基础。", "anchors": ["具身智能", "世界模型", "可执行数字孪生"]},
    {"label": "状态估计", "english": "State Estimation", "description": "从观测数据中推断系统真实状态的过程。", "relation": "是数字孪生、具身控制和世界模型的重要底层能力。", "anchors": ["世界模型", "可执行数字孪生", "具身智能"]},
    {"label": "域随机化", "english": "Domain Randomization", "description": "通过在仿真中随机化条件提升迁移鲁棒性的训练方法。", "relation": "常作为 Sim2Real 和具身智能训练的关键手段。", "anchors": ["世界模型", "具身智能", "仿真"]},
    {"label": "委派", "english": "Delegation", "description": "把子任务分配给其他执行单元或智能体的机制。", "relation": "是智能体系统和驾驭工程中的高频结构。", "anchors": ["驾驭工程", "智能体", "人在回路"]},
    {"label": "升级机制", "english": "Escalation", "description": "当风险、异常或不确定性升高时转交人工或上级处理。", "relation": "是人在回路和高风险智能体系统的核心治理动作。", "anchors": ["驾驭工程", "人在回路", "智能体"]},
    {"label": "审批策略", "english": "Approval Policy", "description": "定义哪些行为必须获得人工或系统批准后才能执行。", "relation": "与人在回路、护栏机制和任务交接直接相关。", "anchors": ["人在回路", "驾驭工程", "护栏机制"]},
    {"label": "失败安全", "english": "Fail-Safe", "description": "在异常情况下退回安全状态的设计原则。", "relation": "适合补足智能体执行和控制系统中的风险治理视角。", "anchors": ["驾驭工程", "人在回路", "护栏机制"]},
    {"label": "可观测性", "english": "Observability", "description": "通过日志、指标与追踪理解系统内部状态的能力。", "relation": "把流式输出、调用追踪和智能体运行监控串联起来。", "anchors": ["驾驭工程", "流式输出", "调用追踪"]},
    {"label": "任务分解", "english": "Task Decomposition", "description": "将复杂问题拆分为多个较小步骤或子任务。", "relation": "连接长链推理、智能体执行与工程编排。", "anchors": ["驾驭工程", "智能体", "长链推理"]},
    {"label": "回退策略", "english": "Fallback Strategy", "description": "在失败或高风险情况下切换到保守执行路径的机制。", "relation": "是稳定智能体系统和交互系统的重要保护层。", "anchors": ["驾驭工程", "流式输出", "护栏机制"]},
    {"label": "记忆管理", "english": "Memory Management", "description": "管理长期、短期与工作记忆内容的策略集合。", "relation": "适合作为上下文压缩、上下文工程和智能体之间的连接词。", "anchors": ["上下文压缩", "上下文工程", "智能体"]},
    {"label": "长上下文建模", "english": "Long-Context Modeling", "description": "面向长输入窗口的表示、检索和推理能力。", "relation": "是上下文压缩和推理能力提升的重要外延概念。", "anchors": ["上下文压缩", "上下文工程", "长链推理"]},
    {"label": "检索增强生成", "english": "Retrieval-Augmented Generation", "aliases": ["RAG"], "description": "通过外部检索补充模型上下文的生成范式。", "relation": "是上下文工程和记忆管理的重要应用方向。", "anchors": ["上下文压缩", "上下文工程", "提示词工程"]},
    {"label": "提示缓存", "english": "Prompt Caching", "description": "复用高成本提示计算结果以降低延迟和成本的机制。", "relation": "与上下文压缩、流式输出和上下文工程密切相关。", "anchors": ["上下文压缩", "流式输出", "上下文工程"]},
    {"label": "精益创业", "english": "Lean Startup", "description": "强调用最小实验和快速反馈验证产品方向的方法论。", "relation": "是最小可行产品背后的方法论来源。", "anchors": ["最小可行产品", "敏捷开发"]},
    {"label": "验证式学习", "english": "Validated Learning", "description": "通过真实反馈验证关键假设是否成立的学习方式。", "relation": "与 MVP、敏捷迭代和假设验证高度相关。", "anchors": ["最小可行产品", "敏捷开发"]},
    {"label": "产品市场契合", "english": "Product-Market Fit", "aliases": ["PMF"], "description": "产品真正满足目标市场核心需求的状态。", "relation": "是 MVP 和精益创业常指向的阶段性目标。", "anchors": ["最小可行产品", "敏捷开发"]},
    {"label": "双钻模型", "english": "Double Diamond", "description": "把问题发现与解决过程拆成发散和收敛两轮的设计框架。", "relation": "适合补足以用户为中心设计和服务设计的结构方法。", "anchors": ["以用户为中心的设计", "服务设计", "交互设计"]},
    {"label": "设计思维", "english": "Design Thinking", "description": "强调以用户为中心、快速原型和迭代验证的问题解决方法。", "relation": "是用户中心设计、原型和敏捷协作的重要桥梁概念。", "anchors": ["以用户为中心的设计", "交互设计", "原型"]},
    {"label": "服务蓝图", "english": "Service Blueprint", "description": "描述前台接触点与后台流程协同关系的服务设计工具。", "relation": "帮助把服务设计与具体流程和触点连接起来。", "anchors": ["服务设计", "以用户为中心的设计", "交互设计"]},
    {"label": "看板", "english": "Kanban", "description": "通过可视化流动和在制品限制管理工作的敏捷方法。", "relation": "与敏捷开发、持续交付和流程改进天然相连。", "anchors": ["敏捷开发", "最小可行产品"]},
    {"label": "极限编程", "english": "Extreme Programming", "aliases": ["XP"], "description": "强调测试、重构、持续集成和反馈循环的敏捷工程实践。", "relation": "补足敏捷开发中更偏工程实践的一面。", "anchors": ["敏捷开发", "最小可行产品"]},
    {"label": "持续交付", "english": "Continuous Delivery", "aliases": ["CD"], "description": "让软件始终保持可发布状态的工程交付能力。", "relation": "连接敏捷开发、开发运维一体化和产品验证节奏。", "anchors": ["敏捷开发", "最小可行产品", "开发运维一体化"]},
    {"label": "数据泄漏", "english": "Data Leakage", "description": "训练、验证和测试信息意外互通导致评估失真的问题。", "relation": "是数据集划分中最关键的质量风险之一。", "anchors": ["数据集划分", "模型蒸馏"]},
    {"label": "分层抽样", "english": "Stratified Sampling", "description": "按类别或属性比例分层后再抽样的数据划分方法。", "relation": "直接补强数据集划分中的代表性控制。", "anchors": ["数据集划分"]},
    {"label": "交叉验证", "english": "Cross-Validation", "description": "通过多轮训练与验证划分评估模型稳定性的策略。", "relation": "是数据划分与模型评估之间的重要桥梁。", "anchors": ["数据集划分", "模型蒸馏"]},
    {"label": "基准测试", "english": "Benchmark", "description": "用标准化数据和任务评价模型或系统表现的做法。", "relation": "连接数据集划分、评测体系和模型比较。", "anchors": ["数据集划分", "智能体评测", "模型蒸馏"]},
    {"label": "鲁棒性", "english": "Robustness", "description": "系统在噪声、分布漂移或异常条件下保持稳定表现的能力。", "relation": "适合连接模型能力评估、世界模型和控制系统安全。", "anchors": ["世界模型", "可执行数字孪生", "模型蒸馏"]},
    {"label": "校准", "english": "Calibration", "description": "让模型置信度与真实正确率更一致的质量属性。", "relation": "是数据评估、蒸馏和高风险系统可信度的重要连接词。", "anchors": ["数据集划分", "模型蒸馏"]},
    {"label": "误差分析", "english": "Error Analysis", "description": "通过系统化分析错误模式改进数据、模型或流程。", "relation": "是数据集划分、模型蒸馏和评测迭代中的关键环节。", "anchors": ["数据集划分", "模型蒸馏"]},
]
OBJECTIVE_KNOWLEDGE_PRIORS = {
    "世界模型": 1.00,
    "规划": 0.98,
    "仿真": 0.97,
    "优化": 0.96,
    "人在回路": 0.95,
    "具身智能": 0.95,
    "搜索": 0.94,
    "模型蒸馏": 0.94,
    "长链推理": 0.93,
    "数字孪生": 0.93,
    "数据集划分": 0.92,
    "模型预测控制": 0.92,
    "状态估计": 0.92,
    "传感器融合": 0.92,
    "可执行数字孪生": 0.91,
    "数据泄漏": 0.90,
    "思维树": 0.90,
    "蒙特卡洛树搜索": 0.90,
    "基准测试": 0.90,
    "智能体": 0.89,
    "鲁棒性": 0.89,
    "交叉验证": 0.88,
    "可解释性": 0.88,
    "驾驭工程": 0.87,
    "上下文工程": 0.87,
    "检索增强生成": 0.86,
    "自洽采样": 0.86,
    "验证器模型": 0.86,
    "上下文压缩": 0.85,
    "长上下文建模": 0.85,
    "校准": 0.84,
    "束搜索": 0.84,
    "过程监督": 0.84,
    "提示词工程": 0.82,
    "持续交付": 0.82,
    "闭环控制": 0.82,
    "可访问性": 0.81,
    "护栏机制": 0.81,
    "调用追踪": 0.80,
    "流式输出": 0.80,
    "智能体评测": 0.80,
    "世界基础模型": 0.80,
    "开发运维一体化": 0.79,
    "智能体编排": 0.79,
    "运动规划": 0.79,
    "轨迹规划": 0.79,
    "最小可行产品": 0.78,
    "仿真到现实迁移": 0.78,
    "数据中心": 0.78,
    "记忆管理": 0.78,
    "敏捷开发": 0.76,
    "失败安全": 0.76,
    "可观测性": 0.76,
    "以用户为中心的设计": 0.75,
    "用户研究": 0.75,
    "验证式学习": 0.75,
    "精益创业": 0.75,
    "任务分解": 0.74,
    "自我反思": 0.74,
    "提示缓存": 0.74,
    "看板": 0.73,
    "极限编程": 0.73,
    "可用性": 0.73,
    "设计思维": 0.72,
    "交互设计": 0.72,
    "服务设计": 0.71,
    "可用性测试": 0.71,
    "分层抽样": 0.71,
    "产品市场契合": 0.70,
    "设计系统": 0.69,
    "服务蓝图": 0.68,
    "任务交接": 0.68,
    "审批策略": 0.68,
    "升级机制": 0.67,
    "委派": 0.67,
    "持久世界": 0.63,
    "邻避现象": 0.60,
    "环境正义": 0.59,
    "环境影响评价": 0.59,
    "贪心搜索": 0.58,
    "氛围编程": 0.34,
}
CANONICAL_TERM_INDEX: dict[str, tuple[str, str]] = {}


def has_cjk(text: str) -> bool:
    return bool(CJK_RE.search(text))


def has_latin(text: str) -> bool:
    return bool(LATIN_RE.search(text))


def clean_text(text: str) -> str:
    return MD_RE.sub("", text).replace("\u00A0", " ").strip()


def normalize_alias(text: str) -> str:
    return NON_WORD_RE.sub("", clean_text(text)).lower()


for item in CANONICAL_TERM_DEFS:
    aliases = set(item.get("aliases", []))
    aliases.add(item["label"])
    aliases.add(item["english"])
    for alias in aliases:
        key = normalize_alias(alias)
        if key:
            CANONICAL_TERM_INDEX[key] = (item["label"], item["english"])


def split_description(item: str) -> tuple[str, str]:
    item = clean_text(item).lstrip("- ").strip()
    for sep in ("：", ":"):
        if sep in item:
            left, right = item.split(sep, 1)
            return left.strip(), right.strip()
    return item, ""


def extract_parenthetical(text: str) -> tuple[str, str]:
    match = PAREN_RE.match(text.strip())
    if not match:
        return text.strip(), ""
    return match.group("base").strip(), match.group("paren").strip()


def parse_term(term_text: str) -> tuple[str, str]:
    term_text = clean_text(term_text)
    base, paren = extract_parenthetical(term_text)

    if paren:
        if has_cjk(base):
            return base, paren
        if not has_cjk(base):
            return base, paren or base

    if has_cjk(term_text) and has_latin(term_text):
        tokens = term_text.split()
        if len(tokens) > 1:
            left: list[str] = []
            right: list[str] = []
            switched = False
            for token in tokens:
                if not switched and has_cjk(token):
                    left.append(token)
                else:
                    switched = True
                    right.append(token)
            if left and right:
                return " ".join(left).strip(), " ".join(right).strip()

    if has_cjk(term_text):
        return term_text, paren

    return term_text, term_text


def canonicalize_term(label: str, english: str) -> tuple[str, str]:
    values = alias_candidates(label, english, raw=label)
    if english and english != label:
        values.extend(alias_candidates("", english, raw=english))

    seen = set()
    for value in values:
        key = normalize_alias(value)
        if not key or key in seen:
            continue
        seen.add(key)
        canonical = CANONICAL_TERM_INDEX.get(key)
        if canonical:
            return canonical

    return clean_text(label), clean_text(english)


def parse_title(title: str, folder_name: str) -> tuple[str, str]:
    lines = [clean_text(line) for line in title.splitlines() if clean_text(line)]
    folder_theme = DATE_PREFIX_RE.sub("", folder_name).strip()
    folder_cn = ""
    folder_en = ""
    if "-" in folder_theme:
      left, right = folder_theme.split("-", 1)
      folder_cn = left.strip()
      folder_en = right.strip()

    if not lines:
        lines = [folder_theme]

    if len(lines) >= 2:
        if has_cjk(lines[0]):
            label = extract_parenthetical(lines[0])[0]
            english = " ".join(part.strip("()（） ") for part in lines[1:] if part.strip("()（） "))
            if not english and folder_en:
                english = folder_en
            return label, english

        combined = " ".join(lines)
        if folder_cn and not has_cjk(combined):
            return folder_cn, combined
        return combined, combined

    only = lines[0]
    if has_cjk(only):
        base, paren = extract_parenthetical(only)
        english = paren
        if not english and folder_en:
            english = folder_en
        return base, english

    if folder_cn and not has_cjk(only):
        return folder_cn, only

    return only, only


def extract_short_english(data: dict, label: str, english: str) -> str:
    texts: list[str] = []
    cover = data.get("cover") or {}
    texts.extend([
        cover.get("title", ""),
        cover.get("definition", ""),
        cover.get("summary", ""),
    ])

    for section in data.get("sections") or []:
        for key in ("title", "header_label", "body", "highlight"):
            value = section.get(key)
            if isinstance(value, str):
                texts.append(value)

    for text in texts:
        cleaned = clean_text(text)
        if label and label in cleaned:
            match = SHORT_EN_RE.search(cleaned)
            if match:
                short = match.group(1).strip()
                if short.lower() != (english or "").lower():
                    return short

    if english and len(english) <= 10 and " " not in english:
        return english

    return ""


def alias_candidates(label: str, english: str, raw: str = "", folder_theme: str = "") -> list[str]:
    values = [label, english, raw, folder_theme]
    aliases: list[str] = []

    for value in values:
        cleaned = clean_text(value)
        if not cleaned:
            continue
        aliases.append(cleaned)
        if "," in cleaned:
            aliases.extend(part.strip() for part in cleaned.split(","))
        if "，" in cleaned:
            aliases.extend(part.strip() for part in cleaned.split("，"))

    normalized = []
    seen = set()
    for value in aliases:
        key = normalize_alias(value)
        if key and key not in seen:
            seen.add(key)
            normalized.append(value)
    return normalized


def node_id_from_text(text: str) -> str:
    key = normalize_alias(text) or "node"
    return f"node-{key}"


def maybe_upgrade_node_labels(node: dict, new_label: str, new_english: str) -> None:
    current_label = node.get("label", "")
    current_english = node.get("english", "")
    new_label = clean_text(new_label)
    new_english = clean_text(new_english)

    if new_label and has_cjk(new_label) and not has_cjk(current_label):
        node["label"] = new_label
        if new_english:
            node["english"] = new_english
        elif current_label and current_label != new_label:
            node["english"] = current_label
        return

    if has_cjk(current_label):
        if not current_english and new_english:
            node["english"] = new_english
        elif not current_english and new_label and not has_cjk(new_label):
            node["english"] = new_label
        return

    if not current_label and new_label:
        node["label"] = new_label
    if not current_english and new_english:
        node["english"] = new_english


def upsert_related_node(
    nodes: dict[str, dict],
    alias_to_node: dict[str, str],
    label: str,
    english: str,
    description: str,
    group: str = "扩展术语",
) -> str:
    label, english = canonicalize_term(label, english)
    target_id = alias_to_node.get(normalize_alias(label)) or node_id_from_text(label or english)

    if target_id not in nodes:
        nodes[target_id] = {
            "id": target_id,
            "label": label,
            "english": english,
            "shortEnglish": english if english and len(english) <= 10 and " " not in english else "",
            "group": group,
            "type": "related",
            "description": clean_text(description),
            "theme_count": 0,
            "mention_count": 0,
            "degree": 0,
            "sources": set(),
            "color": pick_color(label or english, False),
            "archived": False,
        }

    node = nodes[target_id]
    maybe_upgrade_node_labels(node, label, english)
    if not node.get("description") and description:
        node["description"] = clean_text(description)
    for alias in alias_candidates(label, english, raw=english):
        alias_to_node.setdefault(normalize_alias(alias), target_id)
    return target_id


def apply_english_override(node: dict) -> None:
    label = clean_text(node.get("label", ""))
    english = clean_text(node.get("english", ""))
    if has_cjk(label) and not english and label in ENGLISH_OVERRIDES:
        node["english"] = ENGLISH_OVERRIDES[label]


def load_json(path: Path) -> dict | None:
    try:
        return json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return None


def iter_source_files() -> list[Path]:
    files = []
    for path in ROOT.rglob("*.json"):
        if path.parent == OUTPUT_DIR:
            continue
        files.append(path)
    return sorted(files)


def pick_color(text: str, is_theme: bool) -> str:
    if is_theme:
        return "#f8fbff"

    palette = [
        "#9fe6ff",
        "#ffd9a0",
        "#b5f0cd",
        "#e4d2ff",
        "#ffd3cb",
        "#c9eeff",
        "#f7ecae",
    ]
    total = sum(ord(char) for char in text)
    return palette[total % len(palette)]


def ensure_edge(edges: dict[tuple[str, str], dict], source_id: str, target_id: str) -> dict:
    edge_key = tuple(sorted((source_id, target_id)))
    return edges.setdefault(
        edge_key,
        {
            "source": edge_key[0],
            "target": edge_key[1],
            "explicit_count": 0,
            "descriptions": [],
            "themes": set(),
            "signals": set(),
            "text_mentions": set(),
            "shared_terms": set(),
            "shared_themes": set(),
        },
    )


def summarize_edge_description(edge: dict, nodes: dict[str, dict]) -> str:
    if edge["descriptions"]:
        return edge["descriptions"][0]

    if edge["text_mentions"]:
        labels = sorted(edge["text_mentions"])[:3]
        if labels:
            return "正文提及：" + "、".join(labels)

    if edge["shared_terms"]:
        labels = [nodes[node_id]["label"] for node_id in sorted(edge["shared_terms"])[:3] if node_id in nodes]
        if labels:
            return "共享相关词：" + "、".join(labels)

    if edge["shared_themes"]:
        labels = [nodes[node_id]["label"] for node_id in sorted(edge["shared_themes"])[:3] if node_id in nodes]
        if labels:
            return "共同出现在：" + "、".join(labels)

    return ""


def collect_strings(value) -> list[str]:
    results: list[str] = []
    if isinstance(value, str):
        cleaned = clean_text(value)
        if cleaned:
            results.append(cleaned)
        return results
    if isinstance(value, list):
        for item in value:
            results.extend(collect_strings(item))
        return results
    if isinstance(value, dict):
        for item in value.values():
            results.extend(collect_strings(item))
    return results


def searchable_aliases_for_node(node: dict) -> list[str]:
    aliases = alias_candidates(node.get("label", ""), node.get("english", ""), raw=node.get("shortEnglish", ""))
    filtered: list[str] = []
    seen = set()
    for alias in aliases:
        cleaned = clean_text(alias)
        if not cleaned:
            continue
        if has_cjk(cleaned):
            if len(cleaned) < 2:
                continue
        else:
            compact = re.sub(r"[^A-Za-z0-9]", "", cleaned)
            if len(compact) < 4:
                continue
        key = normalize_alias(cleaned)
        if key and key not in seen:
            seen.add(key)
            filtered.append(cleaned)
    return filtered


def normalize_metric(values: dict[str, float]) -> dict[str, float]:
    if not values:
        return {}
    minimum = min(values.values())
    maximum = max(values.values())
    spread = max(maximum - minimum, 1e-9)
    return {key: (value - minimum) / spread for key, value in values.items()}


def compute_weighted_pagerank(node_ids: list[str], links: list[dict], damping: float = 0.85, iterations: int = 32) -> dict[str, float]:
    if not node_ids:
        return {}

    adjacency: dict[str, dict[str, float]] = {node_id: {} for node_id in node_ids}
    for link in links:
        source = link["source"]
        target = link["target"]
        weight = float(link["strength"])
        adjacency[source][target] = adjacency[source].get(target, 0.0) + weight
        adjacency[target][source] = adjacency[target].get(source, 0.0) + weight

    count = len(node_ids)
    base_score = 1.0 / count
    ranks = {node_id: base_score for node_id in node_ids}
    outbound = {node_id: sum(neighbors.values()) for node_id, neighbors in adjacency.items()}

    for _ in range(iterations):
        sink_total = sum(ranks[node_id] for node_id in node_ids if outbound[node_id] == 0.0)
        updated = {}
        for node_id in node_ids:
            rank = (1.0 - damping) / count
            rank += damping * sink_total / count
            for neighbor_id, weight in adjacency[node_id].items():
                if outbound[neighbor_id] > 0.0:
                    rank += damping * ranks[neighbor_id] * (weight / outbound[neighbor_id])
            updated[node_id] = rank
        ranks = updated

    return ranks


def infer_objective_knowledge_weight(node: dict) -> float:
    label = clean_text(node.get("label", ""))
    english = clean_text(node.get("english", ""))
    description = clean_text(node.get("description", ""))

    if label in OBJECTIVE_KNOWLEDGE_PRIORS:
        return OBJECTIVE_KNOWLEDGE_PRIORS[label]
    if english in OBJECTIVE_KNOWLEDGE_PRIORS:
        return OBJECTIVE_KNOWLEDGE_PRIORS[english]

    text = f"{label} {english} {description}".lower()

    if any(keyword in text for keyword in ("world model", "世界模型", "planning", "规划", "simulation", "仿真", "optimization", "优化", "search", "搜索", "reason", "推理", "agent", "智能体", "embodied", "具身智能", "digital twin", "数字孪生", "distillation", "蒸馏")):
        return 0.86
    if any(keyword in text for keyword in ("dataset", "数据集", "benchmark", "基准", "cross-validation", "交叉验证", "calibration", "校准", "robustness", "鲁棒", "explain", "可解释", "data leakage", "泄漏")):
        return 0.82
    if any(keyword in text for keyword in ("context", "上下文", "rag", "retrieval", "memory", "prompt", "trace", "stream", "cache", "long context")):
        return 0.76
    if any(keyword in text for keyword in ("human", "人在", "oversight", "approval", "guardrail", "护栏", "observability", "可观测", "fail-safe", "delegation", "escalation")):
        return 0.75
    if any(keyword in text for keyword in ("agile", "敏捷", "mvp", "lean", "validated learning", "xp", "kanban", "delivery", "devops")):
        return 0.70
    if any(keyword in text for keyword in ("design", "用户", "usability", "可用性", "accessibility", "研究", "service blueprint", "double diamond", "interaction")):
        return 0.69
    if any(keyword in text for keyword in ("persistent world", "持久世界", "data center", "数据中心", "nimby", "邻避", "environmental", "metaverse", "realm", "mmorpg")):
        return 0.58
    if any(keyword in text for keyword in ("vibe coding", "氛围编程")):
        return 0.34
    return 0.64


def main() -> None:
    alias_to_node: dict[str, str] = {}
    nodes: dict[str, dict] = {}
    edges: dict[tuple[str, str], dict] = {}
    theme_files: dict[str, set[str]] = defaultdict(set)
    theme_term_links: dict[str, set[str]] = defaultdict(set)

    files = iter_source_files()

    for path in files:
        data = load_json(path)
        if not data:
            continue

        cover = data.get("cover") or {}
        label, english = parse_title(cover.get("title", ""), path.parent.name)
        label, english = canonicalize_term(label, english)
        folder_theme = DATE_PREFIX_RE.sub("", path.parent.name).strip()
        node_id = alias_to_node.get(normalize_alias(label)) or node_id_from_text(label or english or path.stem)

        if node_id not in nodes:
            short_english = extract_short_english(data, label, english)
            nodes[node_id] = {
                "id": node_id,
                "label": label,
                "english": english,
                "shortEnglish": short_english,
                "group": "主题词",
                "type": "theme",
                "description": clean_text(cover.get("definition") or cover.get("summary") or ""),
                "theme_count": 0,
                "mention_count": 0,
                "degree": 0,
                "sources": set(),
                "color": pick_color(label or english, True),
                "archived": False,
            }

        node = nodes[node_id]
        maybe_upgrade_node_labels(node, label, english)
        if not node.get("shortEnglish"):
            node["shortEnglish"] = extract_short_english(data, node.get("label", ""), node.get("english", ""))
        node["theme_count"] += 1
        node["sources"].add(str(path))
        if "\\Archived\\" in str(path) or str(path).startswith("Archived\\"):
            node["archived"] = True
        theme_files[node_id].add(str(path))

        for alias in alias_candidates(label, english, raw=cover.get("title", ""), folder_theme=folder_theme):
            alias_to_node.setdefault(normalize_alias(alias), node_id)

    for path in files:
        data = load_json(path)
        if not data:
            continue

        cover = data.get("cover") or {}
        label, english = parse_title(cover.get("title", ""), path.parent.name)
        label, english = canonicalize_term(label, english)
        source_id = alias_to_node.get(normalize_alias(label))
        if not source_id:
            continue

        for section in data.get("sections") or []:
            title = clean_text(section.get("title") or section.get("header_label") or "")
            if not any(keyword in title for keyword in SECTION_KEYWORDS):
                continue

            for item in section.get("items") or []:
                term_part, desc = split_description(item)
                related_label, related_english = parse_term(term_part)
                related_label, related_english = canonicalize_term(related_label, related_english)
                candidates = [normalize_alias(value) for value in alias_candidates(related_label, related_english, raw=term_part)]
                target_id = next((alias_to_node[cand] for cand in candidates if cand in alias_to_node), None)

                if not target_id:
                    target_id = node_id_from_text(related_label or related_english)
                    if target_id not in nodes:
                        nodes[target_id] = {
                            "id": target_id,
                            "label": related_label,
                            "english": related_english,
                            "shortEnglish": related_english if related_english and len(related_english) <= 10 and " " not in related_english else "",
                            "group": "相关词条",
                            "type": "related",
                            "description": clean_text(desc),
                            "theme_count": 0,
                            "mention_count": 0,
                            "degree": 0,
                            "sources": set(),
                            "color": pick_color(related_label or related_english, False),
                            "archived": False,
                        }
                    for alias in alias_candidates(related_label, related_english, raw=term_part):
                        alias_to_node.setdefault(normalize_alias(alias), target_id)

                if source_id == target_id:
                    continue

                target_node = nodes[target_id]
                maybe_upgrade_node_labels(target_node, related_label, related_english)
                if not target_node.get("shortEnglish") and related_english and len(related_english) <= 10 and " " not in related_english:
                    target_node["shortEnglish"] = related_english
                target_node["mention_count"] += 1
                target_node["sources"].add(str(path))
                if not target_node["description"]:
                    target_node["description"] = clean_text(desc)

                for alias in alias_candidates(target_node.get("label", ""), target_node.get("english", ""), raw=term_part):
                    alias_to_node.setdefault(normalize_alias(alias), target_id)

                edge = ensure_edge(edges, source_id, target_id)
                edge["explicit_count"] += 1
                edge["themes"].add(source_id)
                edge["signals"].add("explicit")
                if desc and desc not in edge["descriptions"]:
                    edge["descriptions"].append(clean_text(desc))
                theme_term_links[source_id].add(target_id)

    for item in CURATED_EXPANSION_TERMS:
        target_id = upsert_related_node(
            nodes,
            alias_to_node,
            item["label"],
            item.get("english", ""),
            item.get("description", ""),
        )
        target_node = nodes[target_id]
        target_node["sources"].add("curated-expansion")

        for anchor_label in item.get("anchors", []):
            source_id = alias_to_node.get(normalize_alias(anchor_label))
            if not source_id or source_id == target_id:
                continue
            edge = ensure_edge(edges, source_id, target_id)
            edge["signals"].add("curated_expansion")
            edge["themes"].add(source_id)
            relation = clean_text(item.get("relation", ""))
            if relation and relation not in edge["descriptions"]:
                edge["descriptions"].append(relation)
            if nodes[source_id]["type"] == "theme":
                theme_term_links[source_id].add(target_id)

    searchable_aliases = {
        node_id: searchable_aliases_for_node(node)
        for node_id, node in nodes.items()
    }

    for path in files:
        data = load_json(path)
        if not data:
            continue

        cover = data.get("cover") or {}
        label, english = parse_title(cover.get("title", ""), path.parent.name)
        label, english = canonicalize_term(label, english)
        source_id = alias_to_node.get(normalize_alias(label))
        if not source_id:
            continue

        text_fragments = collect_strings(cover)
        for section in data.get("sections") or []:
            title = clean_text(section.get("title") or section.get("header_label") or "")
            if any(keyword in title for keyword in SECTION_KEYWORDS):
                continue
            text_fragments.extend(collect_strings(section))

        search_blob = "\n".join(text_fragments)
        if not search_blob:
            continue

        for target_id, aliases in searchable_aliases.items():
            if target_id == source_id:
                continue
            if not any(alias in search_blob for alias in aliases):
                continue
            edge = ensure_edge(edges, source_id, target_id)
            edge["signals"].add("text_mention")
            edge["text_mentions"].add(nodes[target_id]["label"])

    theme_ids = [node_id for node_id, node in nodes.items() if node["type"] == "theme"]
    related_ids = [node_id for node_id, node in nodes.items() if node["type"] == "related"]

    theme_related_neighbors = {
        node_id: {neighbor_id for neighbor_id in theme_term_links.get(node_id, set()) if nodes.get(neighbor_id, {}).get("type") == "related"}
        for node_id in theme_ids
    }
    related_theme_neighbors: dict[str, set[str]] = defaultdict(set)
    for theme_id, related_set in theme_related_neighbors.items():
        for related_id in related_set:
            related_theme_neighbors[related_id].add(theme_id)

    # Inferred horizontal relation 1:
    # connect theme terms that share multiple related concepts, so clusters
    # can emerge even when authors did not explicitly cross-link themes.
    for left_id, right_id in combinations(sorted(theme_ids), 2):
        shared_related = theme_related_neighbors.get(left_id, set()) & theme_related_neighbors.get(right_id, set())
        if len(shared_related) < 2:
            continue
        edge = ensure_edge(edges, left_id, right_id)
        edge["signals"].add("shared_related_terms")
        edge["shared_terms"].update(shared_related)

    # Inferred horizontal relation 2:
    # connect related concepts that repeatedly co-occur under multiple themes.
    for left_id, right_id in combinations(sorted(related_ids), 2):
        shared_themes = related_theme_neighbors.get(left_id, set()) & related_theme_neighbors.get(right_id, set())
        if len(shared_themes) < 2:
            continue
        edge = ensure_edge(edges, left_id, right_id)
        edge["signals"].add("shared_themes")
        edge["shared_themes"].update(shared_themes)

    links = []
    for edge in edges.values():
        source = nodes[edge["source"]]
        target = nodes[edge["target"]]
        cross_theme = source["type"] == "theme" and target["type"] == "theme"
        reciprocal = len(edge["themes"]) > 1
        prominence = min(source["mention_count"] + source["theme_count"], target["mention_count"] + target["theme_count"])
        explicit_count = edge.get("explicit_count", 0)
        if explicit_count:
            strength = 4 + explicit_count * 2
            if cross_theme:
                strength += 2
            if reciprocal:
                strength += 2
            if prominence >= 2:
                strength += 1
        else:
            strength = 1

        if "curated_expansion" in edge["signals"]:
            strength += 3
        if "text_mention" in edge["signals"]:
            strength += 1 if explicit_count else 2
        if "shared_related_terms" in edge["signals"]:
            strength += min(3, len(edge["shared_terms"]))
        if "shared_themes" in edge["signals"]:
            strength += min(2, len(edge["shared_themes"]) - 1)

        links.append(
            {
                "source": edge["source"],
                "target": edge["target"],
                "strength": min(10, strength),
                "description": summarize_edge_description(edge, nodes),
                "signals": sorted(edge["signals"]),
                "explicit": explicit_count > 0,
            }
        )

    neighbors: dict[str, set[str]] = defaultdict(set)

    for link in links:
        source_id = link["source"]
        target_id = link["target"]
        neighbors[source_id].add(target_id)
        neighbors[target_id].add(source_id)

    raw_importance_scores: dict[str, float] = {}
    for node in nodes.values():
        apply_english_override(node)
        node["degree"] = len(neighbors[node["id"]])

        # Every concept uses the same rubric.
        # Importance should reflect real-world research and engineering value,
        # not whether we studied it as a main topic or how dense this local graph is.
        score = infer_objective_knowledge_weight(node)
        raw_importance_scores[node["id"]] = score
        node["importance_score"] = score
        node["description"] = node["description"] or f"{node['label']} 是当前知识星云中的一个概念节点。"

    min_score = min(raw_importance_scores.values()) if raw_importance_scores else 0.0
    max_score = max(raw_importance_scores.values()) if raw_importance_scores else 1.0
    score_span = max(max_score - min_score, 1e-9)

    for node in nodes.values():
        normalized = (node["importance_score"] - min_score) / score_span
        contrast = normalized ** 1.85
        node["importance"] = round(16 + contrast * 104)

    node_list = sorted(
        nodes.values(),
        key=lambda item: (item["type"] != "theme", -item["importance"], item["label"]),
    )
    for node in node_list:
        node.pop("degree", None)
        node.pop("importance_score", None)
        node["sources"] = sorted(node["sources"])

    theme_count = sum(1 for node in node_list if node["type"] == "theme")
    related_count = len(node_list) - theme_count
    keyword_list = [node["label"] for node in node_list if node["type"] == "theme"][:8]

    payload = {
        "theme": "每日一词关联图谱",
        "englishTitle": "Daily Concept Relation Cloud",
        "summary": f"汇集 {theme_count} 个主题词与 {related_count} 个相关词条，展示它们之间的概念连接。",
        "description": "这张总图谱自动扫描当前工作区内的主题 JSON，提取每个主题本身以及其中出现的相关词条，并把重复概念合并到同一网络中。你可以把它当作一张总览地图，用来串讲概念之间的上下位关系、邻近概念和跨主题连接。",
        "keywords": keyword_list,
        "nodes": node_list,
        "links": sorted(links, key=lambda item: (-item["strength"], item["source"], item["target"])),
    }

    json_path = OUTPUT_DIR / "all-topics-data.json"
    js_path = OUTPUT_DIR / "all-topics-data.js"
    prompt_source_path = OUTPUT_DIR / "prompt-json-only.txt"
    prompt_js_path = OUTPUT_DIR / "prompt-template.js"

    json_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    js_path.write_text(
        "window.RELATION_CLOUD_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    if prompt_source_path.exists():
        prompt_template = prompt_source_path.read_text(encoding="utf-8-sig")
        prompt_js_path.write_text(
            "window.CODEX_PROMPT_TEMPLATE = " + json.dumps(prompt_template, ensure_ascii=False, indent=2) + ";\n",
            encoding="utf-8",
        )

    print(f"Generated {json_path.name} and {js_path.name}")
    print(f"Nodes: {len(node_list)}")
    print(f"Links: {len(links)}")
    print(f"Themes: {theme_count}")
    print(f"Related terms: {related_count}")
    if prompt_source_path.exists():
        print(f"Prompt template: {prompt_js_path.name}")


if __name__ == "__main__":
    main()
