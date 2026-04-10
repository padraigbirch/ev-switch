# Govuk-Design-System - Accessibility

**Pages:** 1

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/get-started/focus-states/

**Contents:**
- Understanding focus state styles
- Link focus state style
- Form input focus state style
- Making focus states accessible for extended and modified components
  - Make focusable text accessible
  - Make other focusable elements accessible
- If you do not use Sass
- Contributing back
- Need help?

Some people use keyboards or other devices to navigate through a page by jumping from one interactive element to the next. Focus states let users know which element they’re currently on and is ready to be interacted with.

Focus states in the GOV.UK Design System use a combination of yellow and black, along with a thick bottom border, to make sure they meet Web Content Accessibility Guidelines (WCAG) 2.2 success criterion 1.4.11 Non-text contrast, level AA on any background colour used on GOV.UK.

The yellow has a high contrast with dark backgrounds and the thick black border has a high contrast against light backgrounds.

When links are focused, they have a yellow background with a black bottom border. This helps the focused link stand out from the rest of the content on the page.

Other components and elements that look like links use the link focus state style. For example, the controls on the Accordion component and Details component.

When form inputs are focused, they have a yellow outline and a thick black border. If the element already has a border, the border gets thicker.

Radios components and checkboxes components use the same style.

If you’ve extended or modified components in the GOV.UK Design System, you can use GOV.UK styles to make the focus states of these components accessible.

How you make focus states accessible depends on if the component is:

If you use Sass, you should include the govuk-focused-text mixin in your component’s :focus selector if that component is focusable text. For example, the component is a link in body text, or the details component:

If you use Sass, you can use 3 GOV.UK Frontend variables if your component has a background colour or border. For example a text input or checkbox.

The 3 Sass variables are:

Use these variables in your components instead of numeric values for the background, text and widths.

To make a component’s focus state accessible without using Sass, you can:

If you’ve extended or modified a component and you think this is useful for the wider government community you can propose an improvement.

You can propose your change to a component on the list of discussions on GitHub.

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (python):
```python
.app-component:focus {
  @include govuk-focused-text;
}
```

Example 2 (scss):
```scss
.app-component:focus {
  @include govuk-focused-text;
}
```

---
