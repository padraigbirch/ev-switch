---
name: govuk-design-system
description: GOV.UK Design System - Styles, components, and patterns for government services
---

# GOV.UK Design System Skill

The GOV.UK Design System provides styles, components, and patterns for building accessible, consistent government services. This skill synthesizes official documentation covering accessibility, components, patterns, styles, and implementation guidance.

## When to Use This Skill

**Trigger this skill when:**
- Building or maintaining UK government digital services
- Implementing GOV.UK Frontend components (buttons, inputs, forms, navigation)
- Creating accessible form patterns (validation, error messages, question pages)
- Applying GOV.UK typography, spacing, and layout styles
- Using Nunjucks macros in GOV.UK Prototype Kit
- Debugging accessibility issues with focus states or screen readers
- Asking about specific GOV.UK components (file upload, notification banner, textarea, etc.)
- Implementing user journey patterns (bank details, phone verification, contact pages)

**Specific use cases:**
- Form validation and error message patterns
- Accessible focus state implementation
- Page template setup and customization
- Component macro configuration (Nunjucks)
- Mobile-responsive layouts using GOV.UK grid
- WCAG 2.2 compliance for government services

## Quick Reference

### Button Component
```html
<button type="submit" class="govuk-button" data-module="govuk-button">
  Save and continue
</button>
```

### Nunjucks Macro Usage
```nunjucks
{% from "govuk/components/button/macro.njk" import govukButton %}

{{ govukButton({
  text: "Save and continue"
}) }}
```

### Text Input with Label as Page Heading
```html
<div class="govuk-form-group">
  <h1 class="govuk-label-wrapper">
    <label class="govuk-label govuk-label--l" for="event-name">
      What is the name of the event?
    </label>
  </h1>
  <input class="govuk-input" id="event-name" name="eventName" type="text">
</div>
```

### Error Message Pattern
```html
<p id="passport-issued-error" class="govuk-error-message">
  <span class="govuk-visually-hidden">Error:</span> The date your passport was issued must be in the past
</p>
```

### Focus State Mixin (Sass)
```scss
.app-component:focus {
  @include govuk-focused-text;
}
```

### Heading Hierarchy
```html
<h1 class="govuk-heading-l">govuk-heading-l</h1>
<h2 class="govuk-heading-m">govuk-heading-m</h2>
<h3 class="govuk-heading-s">govuk-heading-s</h3>
```

### Inset Text
```html
<div class="govuk-inset-text">
  It can take up to 8 weeks to register a lasting power of attorney if there are no mistakes in the application.
</div>
```

### Phone Number Input with Autocomplete
```html
<input class="govuk-input govuk-input--width-20" 
       id="phone-number" 
       name="phoneNumber" 
       type="tel" 
       autocomplete="tel">
```

### New Typography Scale (Opt-in)
```scss
$govuk-new-typography-scale: true;
```

### GOV.UK Brand Refresh (v5.10.0+)
On 25 June 2025, GDS launched a refreshed GOV.UK brand for web. All prototypes MUST use the refreshed brand.

Enable the rebrand via the plugin config in `app/config.json`:
```json
"plugins": {
  "govuk-frontend": {
    "rebrand": true
  }
}
```
Do NOT use the old `govukRebrand: true` top-level config key — it is deprecated.

## Key Concepts

### Component Usage
Components can be used two ways:
1. **HTML** - Copy markup directly into templates
2. **Nunjucks macros** - Use templating with configuration options

When using Nunjucks macros in production with `html` options, **sanitise HTML** to protect against XSS exploits.

### Focus States
GOV.UK uses yellow background + black border for focus states to meet WCAG 2.2 criterion 1.4.11 (Non-text contrast) on any background. Three Sass variables available:
- `$govuk-focus-colour` (yellow background)
- `$govuk-focus-text-colour` (black text)
- `$govuk-focus-width` (border width)

### Error Messages
- Always show errors in an Error Summary at page top AND next to the field
- Include hidden "Error:" prefix for screen readers
- Be specific: "Enter your name" not "This field is required"
- Don't clear form fields when showing errors

### Question Pages
- Start with one question per page
- Always include a Back link
- Set `<label>` or `<legend>` as the page heading for screen reader efficiency
- Use hint text sparingly (single short sentence, no links)

## Reference Files

| File | Content | Pages |
|------|---------|-------|
| `accessibility.md` | Focus state implementation, WCAG compliance, screen reader support | 1 |
| `components.md` | All UI components (file upload, error message, textarea, notification banner, etc.) with HTML/Nunjucks examples | 53 |
| `patterns.md` | User journey patterns (bank details, phone verification, contact pages, question pages) | 19 |
| `styles.md` | Typography, spacing, layout, colours | 14 |
| `other.md` | Setup guides, prototyping, production deployment, community resources, roadmap | 9 |

## Working with This Skill

### For Beginners
1. Start with `other.md` for setup guides (prototyping vs production)
2. Review `styles.md` for typography and layout basics
3. Use `components.md` to find specific UI elements

### For Component Implementation
1. Find the component in `components.md`
2. Copy HTML or Nunjucks macro code
3. Check error message patterns for form components
4. Review accessibility notes (focus states, screen reader text)

### For Form Design
1. Review `patterns.md` for complete patterns (bank details, phone numbers)
2. Follow question page guidance for page structure
3. Implement validation using error message patterns from `components.md`

### For Accessibility
1. Check `accessibility.md` for focus state implementation
2. Use `govuk-visually-hidden` class for screen reader text
3. Ensure `autocomplete` attributes on inputs (WCAG 2.2 requirement)

## Common Error Message Patterns

| Scenario | Message Format |
|----------|---------------|
| Empty field | "Enter [field name]" |
| Wrong format | "Enter [field] in the correct format" |
| Too long | "[Field] must be [X] characters or less" |
| Too short | "[Field] must be [X] characters or more" |
| Invalid file type | "The selected file must be a [types]" |
| File too big | "The selected file must be smaller than [size]" |

## Important Notes

- **Prototype Kit**: When using Nunjucks macros, omit the `{% from ... %}` line
- **File Upload**: Enable improved component (March 2025) via `javascript` macro option
- **Brand Refresh**: June 2025 updates require `plugins.govuk-frontend.rebrand: true` in config.json (NOT the old `govukRebrand` flag)
- **Type Scale**: New typography scale available now, enforced in v6.0.0
- **Phone Numbers**: Use Ofcom reserved numbers for examples (01632 960 001, 07700 900 982)

## GOV.UK Prototype Kit Folder Structure

**CRITICAL:** When generating prototype files, you MUST use this exact folder structure:

```
app/
├── views/
│   ├── layouts/
│   │   └── main.html              ← Base layout (extends govuk-prototype-kit layout)
│   ├── index.html                 ← Homepage/service index
│   └── [service-name]/            ← Service folder (e.g., gift-aid/)
│       ├── index.html             ← Service start page
│       ├── [question-1].html      ← First question page
│       ├── [question-2].html      ← Second question page
│       ├── check-answers.html     ← Summary page
│       └── confirmation.html      ← Confirmation page
├── routes.js                      ← Routing and branching logic
├── config.json                    ← Service configuration
└── assets/
    ├── images/
    ├── javascripts/
    └── sass/
```

### Required Files

**app/views/layouts/main.html** (base layout):
```nunjucks
{% extends "govuk-prototype-kit/layouts/govuk-branded.njk" %}
```

**app/config.json** (service config - must be valid JSON, no comments):
```json
{
  "serviceName": "Your Service Name",
  "plugins": {
    "govuk-frontend": {
      "rebrand": true
    }
  }
}
```
The `rebrand` plugin option enables the refreshed GOV.UK brand (launched 25 June 2025). Always include this.

**app/routes.js** (routing - Prototype Kit v13+):
```javascript
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add routes here - ONLY for branching logic
router.post('/service-name/question-page', function (req, res) {
  const answer = req.session.data['answer']
  if (answer === 'yes') {
    res.redirect('/service-name/yes-path')
  } else {
    res.redirect('/service-name/no-path')
  }
})
```

### File Placement Rules

1. **All view files** must go in `app/views/` (NOT `prototype/` or root)
2. **Service pages** should be in a subfolder: `app/views/[service-name]/`
3. **Layout extends** must reference `layouts/main.html` which extends `govuk-prototype-kit`
4. **Routes file** must be at `app/routes.js` (NOT inside views)
5. **Config** must be valid JSON at `app/config.json`
6. **File extension** must be `.html` (NOT `.njk`)

## CRITICAL: Proto-Pilot Agent Rules

When the agent generates GOV.UK prototype files, it MUST follow these rules:

### 1. Always Use .html Extension
```
✅ service-name/question.html
❌ service-name/question.njk
```

### 2. Always Extend layouts/main.html
```nunjucks
✅ {% extends "layouts/main.html" %}
❌ {% extends "govuk-prototype-kit/layouts/unbranded.njk" %}
❌ {% extends "govuk-prototype-kit/layouts/govuk.html" %}
```

### 3. Always Use Nunjucks Macros (Not Raw HTML)
```nunjucks
✅ {{ govukButton({ text: "Continue" }) }}
❌ <button class="govuk-button">Continue</button>

✅ {{ govukInput({
     label: { text: "Name", classes: "govuk-label--l", isPageHeading: true },
     id: "name", name: "name", value: data['name']
   }) }}
❌ <input class="govuk-input" id="name" name="name">
```

### 4. Always Use beforeContent Block for Back Links
```nunjucks
✅ {% block beforeContent %}
     {{ govukBackLink({ text: "Back", href: "/previous-page" }) }}
   {% endblock %}
❌ <a href="/previous" class="govuk-back-link">Back</a> (inside content block)
```

### 5. Always Bind Session Data
```nunjucks
✅ value: data['registration']
❌ value: "AB12 CDE" (hardcoded)
```

### 6. Use En-Dash in Page Titles
```nunjucks
✅ {% block pageTitle %}Question – Service name – GOV.UK{% endblock %}
❌ {% block pageTitle %}Question - Service name - GOV.UK{% endblock %}
```

### 7. Routes Only for Branching Logic
GOV.UK Prototype Kit automatically routes pages. Only add routes.js entries when:
- User answer determines next page (if/else logic)
- Custom POST processing needed

```javascript
// ✅ Needed: Branching based on answer
router.post('/service/question', function (req, res) {
  if (req.session.data['answer'] === 'yes') {
    res.redirect('/service/yes-path')
  } else {
    res.redirect('/service/no-path')
  }
})

// ❌ Not needed: Linear navigation (kit handles automatically)
router.post('/service/name', function (req, res) {
  res.redirect('/service/next-page')  // Don't do this!
})
```

### Page Template Pattern

All question pages should follow this structure:
```nunjucks
{% extends "layouts/main.html" %}

{% block pageTitle %}
  Your question here? – Service name – GOV.UK
{% endblock %}

{% block beforeContent %}
  {{ govukBackLink({
    text: "Back",
    href: "/service/previous-page"
  }) }}
{% endblock %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      <form action="/service/next-page" method="post">
        
        {{ govukInput({
          label: {
            text: "Your question here?",
            classes: "govuk-label--l",
            isPageHeading: true
          },
          id: "fieldName",
          name: "fieldName",
          value: data['fieldName']
        }) }}
        
        {{ govukButton({
          text: "Continue"
        }) }}
        
      </form>
    </div>
  </div>
{% endblock %}
```

## Resources

- **GOV.UK Frontend npm package**: Primary installation method
- **GOV.UK Prototype Kit**: For rapid prototyping (v7+ required)
- **GitHub Discussions**: Community feedback and research findings
- **Slack**: #govuk-design-system channel for government teams