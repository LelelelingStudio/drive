// 媒体清单：站点从这里读取，无需后端。
// slug 用于独立链接：index.html?v=slug
// 线上文件名全英文；title 为网页显示的原始名称。
// 视频 levels 为该内容支持的清晰度档（从高到低）；文件在 media/<slug>/<level>.mp4。
// 音频为 media/<slug>/audio.mp3。
// intro：页面上显示的简洁介绍；detail：只交给小了的详细后台资料，不在页面展示。
window.MEDIA = [
  {
    slug: "fragrant-myrrh-shizuku-chen",
    title: "馨香的没药——Shizuku Chen教练",
    subtitle: "视频",
    kind: "video",
    duration: "1:59",
    durationSec: 119.1,
    orientation: "landscape",
    levels: ["1080p", "720p", "480p", "360p", "240p", "144p"],
    intro: "基督教赞美诗《馨香的没药》影像，Shizuku Chen 教练版本，时长约2分钟。",
    detail: "本内容为基督教赞美诗《馨香的没药》的影像版本，指导/表演者为 Shizuku Chen 教练，时长1分59秒，横屏，最高1080p。《馨香的没药》是华人教会常见赞美诗；“没药”在圣经中是贵重香料，常用来比喻基督的馨香、降卑与舍己，同名诗歌流传多个词曲版本。歌词语句以播放页面字幕面板为准；不要臆测教练身份，画面具体形式（演唱/跟练/讲解）以实际播放为准。"
  },
  {
    slug: "last-christmas-grace-zhou",
    title: "Last Christmas——Grace Zhou",
    subtitle: "视频",
    kind: "video",
    duration: "0:52",
    durationSec: 51.9,
    orientation: "landscape",
    levels: ["720p", "480p", "360p", "240p", "144p"],
    intro: "经典圣诞歌曲《Last Christmas》演唱视频，Grace Zhou，约52秒，横屏。",
    detail: "本内容为《Last Christmas》演唱视频，演唱者 Grace Zhou，时长0:52，横屏，最高720p。《Last Christmas》是英国双人组合 Wham!（威猛乐队）1984年的圣诞流行金曲，由 George Michael 创作并演唱，是全球流传最广的圣诞歌曲之一，常被翻唱。本视频为 Grace Zhou 的翻唱版本；不要编造演唱者背景与未提供的歌词细节。"
  },
  {
    slug: "last-christmas-anna-zhang",
    title: "Last Christmas——Anna Zhang",
    subtitle: "视频",
    kind: "video",
    duration: "1:21",
    durationSec: 81.4,
    orientation: "portrait",
    levels: ["480p", "360p", "240p", "144p"],
    intro: "《Last Christmas》演唱视频，Anna Zhang，约1分21秒，竖屏。",
    detail: "本内容为《Last Christmas》演唱视频，演唱者 Anna Zhang，时长1:21，竖屏，最高480p。《Last Christmas》是 Wham! 1984年圣诞金曲，George Michael 创作。这是 Anna Zhang 的翻唱版本，与 Grace Zhou 版是两条独立录制。不要编造演唱者背景与未提供的歌词细节。"
  },
  {
    slug: "lawrence-violin-ella-zhao",
    title: "圣诞快乐劳伦斯先生 · 小提琴——Ella Zhao",
    subtitle: "视频",
    kind: "video",
    duration: "4:52",
    durationSec: 291.7,
    orientation: "portrait",
    levels: ["480p", "360p", "240p", "144p"],
    subState: "none",
    intro: "《Merry Christmas Mr. Lawrence》小提琴演奏，Ella Zhao，约4分52秒，竖屏。",
    detail: "本内容为《Merry Christmas Mr. Lawrence》（圣诞快乐，劳伦斯先生）小提琴演奏视频，演奏者 Ella Zhao，时长4:52，竖屏，最高480p。该曲是坂本龙一（Ryuichi Sakamoto）为1983年同名电影创作的配乐，也是他的代表作之一，旋律被广泛改编为纯音乐演奏，此为小提琴独奏改编版。与 Joshua Chen 的钢琴版是两条独立作品。不要编造演奏者背景；作曲家生平只讲公认常识，不展开未提供细节。"
  },
  {
    slug: "studio-intro-old",
    title: "工作室介绍视频（旧版存档）",
    subtitle: "存档 · 视频",
    kind: "video",
    duration: "1:38",
    durationSec: 97.9,
    orientation: "landscape",
    levels: ["480p", "360p", "240p", "144p"],
    archive: true,
    subState: "none",
    intro: "了了了岭工作室的早期宣传片，状态很旧，约6个月前录制，仅作存档。",
    detail: "本内容是了了了岭工作室的早期宣传片（archive 存档），状态非常古老，约6个月前的版本，时长1:38，横屏，最高480p，只作历史留存，不代表当前工作室样貌，不要说成最新介绍。"
  },
  {
    slug: "lawrence-piano-joshua-chen",
    title: "圣诞快乐劳伦斯先生 · 钢琴——Joshua ZY Chen",
    subtitle: "音频",
    kind: "audio",
    duration: "1:11",
    durationSec: 71.0,
    orientation: "square",
    quality: "音质 128kbps",
    subState: "none",
    intro: "《Merry Christmas Mr. Lawrence》钢琴演奏音频，Joshua ZY Chen，约1分11秒，音质128kbps。",
    detail: "本内容为《Merry Christmas Mr. Lawrence》钢琴演奏音频，演奏者 Joshua ZY Chen，时长1:11，音质128kbps。该曲为坂本龙一1983年电影同名配乐代表作，此为钢琴版。与 Ella Zhao 的小提琴版是两条独立作品。不要编造演奏者背景。"
  },
  {
    slug: "silent-night-simeon-xia",
    title: "Silent Night——Simeon Xia",
    subtitle: "音频",
    kind: "audio",
    duration: "0:39",
    durationSec: 39.1,
    orientation: "square",
    quality: "音质 96kbps",
    subState: "none",
    intro: "圣诞颂歌《Silent Night》（平安夜）伴奏版，Simeon Xia，约39秒，音质96kbps。",
    detail: "本内容为圣诞颂歌《Silent Night》（平安夜），演绎者 Simeon Xia，时长0:39，音质96kbps。《Silent Night》是1818年在奥地利诞生的著名圣诞颂歌，德语原名 Stille Nacht，由 Franz Xaver Gruber 作曲、Joseph Mohr 作词，是世界上被翻译语种最多的歌曲之一。不要编造演绎者背景。"
  },
  {
    slug: "farm-music-test",
    title: "农场配乐（测试存档）",
    subtitle: "存档 · 音频",
    kind: "audio",
    duration: "3:10",
    durationSec: 189.6,
    orientation: "square",
    quality: "音质 96kbps",
    archive: true,
    subState: "none",
    intro: "农场主题配乐测试存档，约3分10秒，音质96kbps，仅作测试留存。",
    detail: "本内容为农场主题背景音乐的测试存档（archive），时长3:10，音质96kbps，仅用于测试与留存，非正式发行曲目。不要描述为正式作品。"
  },
  {
    slug: "mary-did-you-know-lucy-wang-lois-tong",
    title: "Mary Did You Know——Lucy Wang & Lois Tong",
    subtitle: "音频",
    kind: "audio",
    duration: "1:40",
    durationSec: 100.4,
    orientation: "square",
    quality: "音质 192kbps",
    intro: "圣诞颂歌《Mary Did You Know》（玛丽，你可知道）合唱音频，Lucy Wang 与 Lois Tong，约1分40秒，音质192kbps。",
    detail: "本内容为圣诞赞美诗《Mary, Did You Know?》（玛丽，你可知道）合唱音频，演唱者 Lucy Wang 与 Lois Tong，时长1:40，音质192kbps。该曲由 Mark Lowry 作词、Buddy Greene 作曲，1998年收录于 Gaither 专辑《Still The Greatest Story Ever Told》，歌词围绕玛利亚与圣婴耶稣的奥秘，是流传很广的圣诞/赞美诗歌。本条目歌词以播放页面字幕面板为准；不要编造演唱者背景与未提供的细节。"
  },
  {
    slug: "santa-baby-rebecca-chen",
    title: "Santa Baby——Rebecca Chen",
    subtitle: "音频",
    kind: "audio",
    duration: "2:13",
    durationSec: 133.5,
    orientation: "square",
    quality: "音质 192kbps",
    subState: "pending",
    intro: "经典圣诞歌曲《Santa Baby》演唱音频，Rebecca Chen，约2分13秒，音质192kbps。",
    detail: "本内容为圣诞歌曲《Santa Baby》演唱音频，演唱者 Rebecca Chen，时长2:13，音质192kbps，立体声。《Santa Baby》是1953年问世的经典圣诞歌曲，由 Joan Javits 与 Philip Springer 创作，Eartha Kitt 首唱；本条目歌词字幕整理中，暂不展示逐句歌词，不要编造演唱者背景与未提供的细节。"
  }
];
