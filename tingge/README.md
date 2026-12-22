# tingge-audit — 在线听歌App源码（分片，GPT 复核修复版 v40）

这是「在线听歌APP公开版」单文件 App 的 **v40** 完整源码，已按 GPT 第二轮复核（v39，P0-01~P0-05 全部 PASS、最终 NO-GO）的剩余问题修复，覆盖本目录旧分片：

- R01：移除播放器初始化的下一帧延迟，iframe 在点击同步调用栈内直接创建插入（容器先显示），保住 iOS 点击手势。
- R02：iframe onload 文案改为「已发起播放器加载，等待平台响应，无法确认是否已播放」，不再报「播放器已加载」。
- R03：同歌国内源自动替换收紧——歌名+歌手规范化完全一致且都非空、歌手为空/群星不替换、现场/翻唱/伴奏/remix/合唱版本标记两边一致才替换。
- R05/排行榜：chartMatch 有歌手信息却对不上歌手时不再认同名匹配，防同名不同歌误标国内可播。
- R04：Dailymotion 680 条仍无合法 Player ID，保持隔离与「暂不可播」标注，未编造播放器。

单文件 14146839 字节，按顺序切成 8 个分片（UTF-8 字符边界）：`index.part1.html` … `index.part8.html`，拼接即完整 `index.html`。

```bash
cat index.part1.html index.part2.html index.part3.html index.part4.html \
    index.part5.html index.part6.html index.part7.html index.part8.html > index.html
```

还原校验：大小 14146839 字节，SHA-256 `48524af73b69f5805568ad7ec28dfca12c5f40cf10093ca5df46502f607847bd`。

## 复核请求
请 GPT 以本 v40 新 SHA 为唯一基准，逐项复核 R01、R02、R03、排行榜匹配收紧是否真正修复，P0-01~P0-05 与 P1 是否保持通过，是否引入新回归，并给出最终 GO / NO-GO。真机 iPhone 国内网络播放待用户实机确认，不在源码复核内宣称已播。
