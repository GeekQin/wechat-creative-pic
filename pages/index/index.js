Page({
  data: {
    styles: [
      { key: 'anime', label: '🎨 动漫风', desc: '日漫/美漫风格插画', example: 'https://picsum.photos/200/200?random=60' },
      { key: 'real', label: '📷 写实风', desc: '照片级真实感图像', example: 'https://picsum.photos/200/200?random=61' },
      { key: '3d', label: '🎮 3D风', desc: '卡通3D渲染效果', example: 'https://picsum.photos/200/200?random=62' },
      { key: 'cyber', label: '🤖 赛博朋克', desc: '霓虹科幻风格', example: 'https://picsum.photos/200/200?random=63' },
      { key: 'chinese', label: '🏮 国风', desc: '水墨/传统东方美学', example: 'https://picsum.photos/200/200?random=64' },
      { key: 'oil', label: '🖼️ 油画风', desc: '印象派/古典油画', example: 'https://picsum.photos/200/200?random=65' }
    ],
    selectedStyle: 'anime'
  },
  onLoad() { this._loadGallery() },
  selectStyle(e) { this.setData({ selectedStyle: e.currentTarget.dataset.style }) },
  goCreate() {
    const { selectedStyle } = this.data
    wx.navigateTo({ url: `/pages/create/create?style=${selectedStyle}` })
  },
  goGallery() { wx.navigateTo({ url: '/pages/gallery/gallery' }) },
  _loadGallery() {
    const app = getApp()
    this.setData({ gallery: app.globalData.gallery || [] })
  },
  onShow() { this._loadGallery() }
})
