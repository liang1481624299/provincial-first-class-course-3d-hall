# 讲解音频目录

按单元 id 放五段 MP3，前端会自动加载；文件缺失时讲解卡自动回落到字幕，不会报错。

| 文件名 | 对应单元 |
| --- | --- |
| `folk-song.mp3` | 民歌 |
| `dance-music.mp3` | 民间歌舞音乐 |
| `xiqu-music.mp3` | 戏曲音乐 |
| `shuochang-music.mp3` | 说唱音乐 |
| `instrumental-music.mp3` | 民间器乐 |

建议：64 kbps 单声道，60–90 秒，提前用自有音色（GPT-SoVITS 等）预生成，不要依赖服务器实时合成。

> 音频体积较大，默认不纳入 git（见根目录 `.gitignore`），部署时单独上传到服务器同名目录即可。
