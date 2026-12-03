import { Fragment, h } from "preact"
import { resolveRelative } from "@quartz-community/utils/path"

// CustomBlocks —— 纯 YAML 驱动的页面元素块
// ------------------------------------------------------------------
// 所有要显示的文字、链接、图片、分隔线都写在 quartz.config.yaml 的
// options.blocks 里，本文件不再硬编码任何站点内容。
// 每个 block 支持的字段：
//   slot        页内位置：header / left / beforeBody / afterBody / right / footer
//               （默认 afterBody；框架会按当前槽位传 blockSlot 来筛选）
//   type        link | image | text | divider
//   class       外层容器的附加 class（复用已有样式，如 footer-reward）
//   enabled     设为 false 可临时隐藏，不删配置
//   link:       text, href, title, newTab
//   image:      src, href, alt, caption, captionClass, width, maxWidth,
//               loading, newTab
//   text:       text
//   divider:    （无必填字段）
// href / src 既支持站内相对路径（按页面深度自动生成 ../），
// 也支持 / 开头的绝对路径和完整 http(s) 外链。外链自动新窗口打开。
const defaultOptions = { blocks: [] }

const isExternal = (value) =>
  /^(https?:|mailto:|tel:|data:|#|\/\/)/i.test(String(value ?? ""))

const resolveUrl = (slug, value) => {
  if (typeof value !== "string" || !value) return undefined
  // 外链、锚点、/ 开头的绝对路径都原样保留；
  // 其余按当前页面深度补 ../，避免子页面 404
  if (isExternal(value) || value.startsWith("/")) return value
  return resolveRelative(slug, value)
}

const classList = (...parts) => parts.filter(Boolean).join(" ")

const openInNewTab = (href, newTab) => {
  const external = isExternal(href)
  if (!external && newTab !== true) return {}
  const extra = { target: "_blank", rel: "noopener noreferrer" }
  // 双保险：SPA 见到 data-router-ignore 会放行，不会把新窗口吞掉
  if (!external) extra["data-router-ignore"] = ""
  return extra
}

const CustomBlocks = (userOpts) => {
  const opts = { ...defaultOptions, ...(userOpts ?? {}) }
  const blocks = Array.isArray(opts.blocks) ? opts.blocks : []

  const renderBlock = (block, slug) => {
    const outerClass = classList("custom-block", block.class)
    if (block.type === "divider") {
      return h("hr", { class: classList("custom-block-divider", block.class) })
    }

    if (block.type === "text") {
      return h("div", { class: outerClass }, block.text ?? "")
    }

    if (block.type === "image") {
      const img = h("img", {
        src: resolveUrl(slug, block.src),
        alt: block.alt ?? "",
        loading: block.loading ?? "lazy",
        decoding: "async",
        width: block.width,
        style: block.maxWidth ? { maxWidth: block.maxWidth } : undefined,
      })
      const visual = block.href
        ? h(
            "a",
            {
              href: resolveUrl(slug, block.href),
              title: block.title,
              ...openInNewTab(block.href, block.newTab),
            },
            img,
          )
        : img
      const caption = block.caption
        ? h(
            "div",
            { class: block.captionClass ?? `${block.class ?? "custom-block"}-caption` },
            block.caption,
          )
        : null
      return h("div", { class: outerClass, children: [visual, caption] })
    }

    // 默认 / link：文字链接
    const href = resolveUrl(slug, block.href) ?? "#"
    const newTabExtras = openInNewTab(block.href, block.newTab)
    // 站内普通链接沿用 Quartz 的 internal 语义（SPA 导航、悬停预览）
    const linkAttrs = {
      href,
      title: block.title,
      ...(Object.keys(newTabExtras).length > 0 ? newTabExtras : { class: "internal" }),
    }
    return h("div", {
      class: outerClass,
      children: h("a", linkAttrs, block.text ?? block.title ?? href),
    })
  }

  const CustomBlocksComponent = ({ fileData, blockSlot }) => {
    const own = blocks.filter(
      (block) =>
        block &&
        block.enabled !== false &&
        (block.slot ?? "afterBody") === blockSlot,
    )
    if (own.length === 0) return null
    return h(Fragment, {
      children: own.map((block) => renderBlock(block, fileData?.slug)),
    })
  }

  // 样式随组件走（原先写在 top-nav 框架里）。选择器保留 frame 前缀，
  // 只在使用 top-nav 框架的页面生效；原有 class 名不变，视觉保持一致。
  CustomBlocksComponent.css = `
/* 未指定 class 的新块：给一组克制的默认外观，开箱即可用 */
.page[data-frame="top-nav"] .custom-block {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: var(--secondary);
}
.page[data-frame="top-nav"] .custom-block a {
  color: var(--secondary);
}
.page[data-frame="top-nav"] .custom-block img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}
.page[data-frame="top-nav"] .custom-block-caption {
  margin-top: 0.4rem;
  font-size: 0.85rem;
  color: var(--secondary);
}
/* 页脚文字链接：与上方 afterBody 内容（反链等）分隔，居中、弱化 */
.page[data-frame="top-nav"] .page-footer .footer-reward {
  margin-top: 1.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--lightgray);
  text-align: center;
  font-size: 0.9rem;
}
.page[data-frame="top-nav"] .page-footer .footer-reward a {
  color: var(--secondary);
}
/* 右侧栏底部图片：居中、与上方可视内容分隔，caption 弱化 */
.page[data-frame="top-nav"] .right.sidebar .sidebar-reward {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--lightgray);
  text-align: center;
}
.page[data-frame="top-nav"] .right.sidebar .sidebar-reward a {
  display: inline-block;
}
.page[data-frame="top-nav"] .right.sidebar .sidebar-reward img {
  max-width: 200px;
  width: 100%;
  height: auto;
  border-radius: 6px;
  display: inline-block;
}
.page[data-frame="top-nav"] .right.sidebar .sidebar-reward-caption {
  margin-top: 0.4rem;
  font-size: 0.85rem;
  color: var(--secondary);
}
`

  CustomBlocksComponent.displayName = "CustomBlocks"
  return CustomBlocksComponent
}

export { CustomBlocks }
