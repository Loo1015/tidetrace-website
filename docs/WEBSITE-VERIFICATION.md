# Website Verification Checklist

发版或大幅改版前逐项核验：
- [ ] `pnpm verify`（`astro check` + `astro build` + `scripts/smoke.mjs`）全绿
- [ ] 桌面 1440px 与移动 390px 首屏及文档页无横向溢出
- [ ] 中英文文档与法务页（隐私政策/服务条款/许可声明）路径与链接无 404
- [ ] 下载页版本号与客户端最新 GitHub Release 对齐
