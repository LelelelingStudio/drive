// 媒体清单：站点从这里读取，无需后端。
// slug 用于独立链接：index.html?v=slug
// 线上文件名全英文；title 为网页显示的原始名称。
// 视频 levels 为该内容支持的清晰度档（从高到低）；文件在 media/<slug>/<level>.mp4。
// 音频为 media/<slug>/audio.m4a。
window.MEDIA = [
  {
    slug: "fragrant-myrrh-shizuku-chen",
    title: "馨香的没药——Shizuku Chen教练",
    subtitle: "视频",
    kind: "video",
    duration: "1:59",
    durationSec: 119.1,
    orientation: "landscape",
    levels: ["1080p", "720p", "480p", "360p", "240p", "144p"]
  },
  {
    slug: "last-christmas-grace-zhou",
    title: "Last Christmas——Grace Zhou",
    subtitle: "视频",
    kind: "video",
    duration: "0:52",
    durationSec: 51.9,
    orientation: "landscape",
    levels: ["720p", "480p", "360p", "240p", "144p"]
  },
  {
    slug: "last-christmas-anna-zhang",
    title: "Last Christmas——Anna Zhang",
    subtitle: "视频",
    kind: "video",
    duration: "1:21",
    durationSec: 81.4,
    orientation: "portrait",
    levels: ["480p", "360p", "240p", "144p"]
  },
  {
    slug: "lawrence-violin-ella-zhao",
    title: "圣诞快乐劳伦斯先生 · 小提琴——Ella Zhao",
    subtitle: "视频",
    kind: "video",
    duration: "4:52",
    durationSec: 291.7,
    orientation: "portrait",
    levels: ["480p", "360p", "240p", "144p"]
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
    archive: true
  },
  {
    slug: "lawrence-piano-joshua-chen",
    title: "圣诞快乐劳伦斯先生 · 钢琴——Joshua ZY Chen",
    subtitle: "音频",
    kind: "audio",
    duration: "1:11",
    durationSec: 71.0,
    orientation: "square",
    quality: "音质 90kbps"
  },
  {
    slug: "silent-night-simeon-xia",
    title: "Silent Night——Simeon Xia",
    subtitle: "音频",
    kind: "audio",
    duration: "0:39",
    durationSec: 39.1,
    orientation: "square",
    quality: "音质 60kbps"
  },
  {
    slug: "farm-music-test",
    title: "农场配乐（测试存档）",
    subtitle: "存档 · 音频",
    kind: "audio",
    duration: "3:10",
    durationSec: 189.6,
    orientation: "square",
    quality: "音质 60kbps",
    archive: true
  }
];
