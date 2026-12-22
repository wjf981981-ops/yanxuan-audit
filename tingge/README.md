# tingge-audit — 在线听歌App源码（分片）

这是「在线听歌APP公开版」的单文件 App 完整源码，因单文件 13,989,400 字节超过上传通道上限，按顺序切成 8 个分片存放于本目录：

- `index.part1.html` … `index.part8.html`（每片约 1.9MB）

注：源码中有一行曲库数据长达约 11.6MB，无法纯按行边界切分；分片在 UTF-8 字符边界切开，不截断任何字符，按顺序拼接即为完整、字节一致的 `index.html`。

## 拼接还原

```bash
cat index.part1.html index.part2.html index.part3.html index.part4.html \
    index.part5.html index.part6.html index.part7.html index.part8.html > index.html
```

还原后校验：文件大小应为 13,989,400 字节，SHA-256 应为
`a1a5868d2f1bf2abe0afbc8d98d0446206aed86eed480725210dcf330e0fa52e`。

## 审查重点

供 GPT 逐行审查**视频播放问题**：用户反馈 App 里视频都是链接、不能直接播放。请重点看：

1. 播放器实现：点击视频条目后是站内播放还是跳外链，判断逻辑在哪；
2. iframe 嵌入：各平台（B站/网易云/YouTube 等）嵌入 URL 的构造、sandbox/allow 属性、是否被拦截或降级为链接；
3. 国内源逻辑：流行专区（抖音/TikTok 热歌）应使用 B站/网易云等国内可播源，YouTube 嵌入在国内网络等于链接——检查是否有条目仍走 YouTube 或其他国内打不开的源；
4. 站外播放条目的标注与队列隔离是否正确。

要求：站内直接播放（16:9 官方播放器：画面/暂停/进度/全屏），实在嵌不了的才标「站外播放」并写清原因。
