# 关联词云演示

这是一个适合展示、知识分享场景的“关联词云”原型。

当前默认版本已经自动聚合当前工作区里的主题 JSON，生成一张总图谱。

- 词的字号表示重要性
- 词与词之间用线连接
- 线条粗细表示关联紧密程度
- 节点带有轻微漂浮感，可拖拽重排
- 悬停词条后会高亮其邻接关系

## 文件说明

- `index.html`：展示页面
- `all-topics-data.js`：页面默认读取的总图谱数据文件
- `all-topics-data.json`：总图谱的 JSON 版本
- `build_relation_cloud.py`：扫描所有主题 JSON 并重新生成总图谱
- `persistent-world-data.js`：早期单主题示例数据
- `persistent-world-data.json`：早期单主题示例数据

## 重新生成总图谱

在当前目录运行：

```powershell
python .\关联词云-linked-wordcloud\build_relation_cloud.py
```

脚本会自动扫描当前工作区内的主题 JSON，提取：

- 每个主题词本身
- `相关联词条`
- `相关名词`
- `相关专业术语`

然后输出新的 `all-topics-data.js` 和 `all-topics-data.json`。

## 如何改成你的主题

修改 `persistent-world-data.json` 里的两部分：

- `nodes`
  - `label`：词条名称
  - `importance`：重要性，数值越大字号越大
  - `description`：右侧说明文字
- `links`
  - `source` / `target`：连接哪两个词
  - `strength`：紧密程度，数值越大线越粗
  - `description`：讲解这条关系时显示的说明

如果你愿意，我下一步可以继续帮你做：

1. 从你每天的主题 JSON 自动抽取词条，生成初版关联词云数据
2. 再补一个静态导出版本，方便你直接放进 PPT 或海报
