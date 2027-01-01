// Initial demo data. Each entry is a normalised song record:
// duration is stored in seconds, rating is 0-5 stars, favorite is a boolean flag.
export function seedSongs() {
  const now = Date.now()
  const rows = [
    ['夜曲', '周杰伦', '十一月的萧邦', 226, 5, true, '流行'],
    ['晴天', '周杰伦', '叶惠美', 269, 5, true, '流行'],
    ['海阔天空', 'Beyond', '乐与怒', 326, 4, true, '摇滚'],
    ['千千阙歌', '陈慧娴', '永远是你的朋友', 271, 4, false, '经典'],
    ['起风了', '买辣椒也用券', '起风了', 311, 5, false, '流行'],
    ['Shape of You', 'Ed Sheeran', '÷', 233, 4, true, 'Pop'],
    ['Blinding Lights', 'The Weeknd', 'After Hours', 200, 5, false, 'Synth-pop'],
    ['Levitating', 'Dua Lipa', 'Future Nostalgia', 203, 4, false, 'Disco'],
    ['Yellow', 'Coldplay', 'Parachutes', 269, 4, true, 'Alternative'],
    ['Hotel California', 'Eagles', 'Hotel California', 390, 3, false, 'Classic Rock']
  ]

  return rows.map(([title, artist, album, duration, rating, favorite, genre], index) => ({
    id: `seed-${index + 1}`,
    title,
    artist,
    album,
    duration,
    rating,
    favorite,
    genre,
    createdAt: now - index * 1000
  }))
}
