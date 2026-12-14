# Deployment Notes

- 托管目标：Cloudflare Workers / Pages（静态资产配置见 `wrangler.jsonc`）
- 正式域名：待定后替换 `astro.config.mjs` 中的 `site` 字段，并配置 DNS 与 HTTPS
- 本地构建验证：`pnpm verify`
