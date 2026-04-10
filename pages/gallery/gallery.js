Page({ data: { items: [] }, onShow() { const app = getApp(); this.setData({ items: app.globalData.gallery || [] }) } })
