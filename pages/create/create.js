Page({
  data: {
    style: 'anime',
    prompt: '',
    resultPath: '',
    loading: false,
    templates: {
      anime: ['在樱花树下奔跑的少女，动漫插画风格', '赛博朋克城市夜景，霓虹灯光', '森林中的魔法少女，发光魔法特效'],
      real: ['城市天际线风景照，4K高清', '咖啡馆窗边读书的女子，复古胶片风', '海边的日落余晖，电影感色调'],
      '3d': ['Q版卡通角色设计，盲盒风格', '未来科技城市3D渲染', '可爱小动物3D模型，黏土质感'],
      cyber: ['赛博朋克女主角，霓虹灯光', '未来都市夜景，全息投影', '机械臂与人类神经网络连接'],
      chinese: ['水墨山水画意境，云雾缭绕', '古代宫殿夜景，灯火辉煌', '敦煌飞天壁画风格'],
      oil: ['向日葵花海，梵高风格笔触', '雨后巴黎街道，印象派', '蒙娜丽莎的现代版本']
    }
  },
  onLoad(e) {
    if (e.style) this.setData({ style: e.style })
  },
  onPromptInput(e) { this.setData({ prompt: e.detail.value }) },
  applyTemplate(e) {
    const t = e.currentTarget.dataset.t
    this.setData({ prompt: t })
  },
  generate() {
    if (!this.data.prompt.trim()) { wx.showToast({ title: '请输入描述', icon: 'none' }); return }
    this.setData({ loading: true })
    // 模拟AI生成（实际需调用AI API）
    setTimeout(() => {
      const r = 'https://picsum.photos/600/600?random=' + Date.now()
      this.setData({ resultPath: r, loading: false })
      // 保存到画廊
      const app = getApp()
      const gallery = app.globalData.gallery || []
      gallery.unshift({ url: r, prompt: this.data.prompt, style: this.data.style, time: new Date().toLocaleDateString() })
      app.globalData.gallery = gallery.slice(0, 50)
      wx.showToast({ title: '生成成功！', icon: 'success' })
    }, 2000)
  },
  saveImage() {
    if (!this.data.resultPath) return
    wx.saveImageToPhotosAlbum({
      filePath: this.data.resultPath,
      success: () => wx.showToast({ title: '已保存', icon: 'success' }),
      fail: () => wx.showToast({ title: '保存失败', icon: 'error' })
    })
  }
})
