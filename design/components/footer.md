---
id: footer
version: 0.1.0
lifecycle: interim
---

# Footer

## 1. Requirements

## 2. Rules and reasons

the deloitte.com footer: "Let's connect" link bands, social row, legal band.
Contract: design/components/footer.json

Content: the /footer document (path overridable by `footer` page metadata), sections
classified by content: top (heading + primary link list), columns (h4 + list, repeated),
social (heading + list of social links, rendered as icons) and legal (link list +
paragraphs). Pages with `Template: insights` render ./footer-insights.js instead.
