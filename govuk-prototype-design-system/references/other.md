# Govuk-Design-System - Other

**Pages:** 9

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/cookies/

**Contents:**
- Success
- Cookies
- Essential cookies (strictly necessary)
- Analytics cookies (optional)
- Marketing and Communications Cookies

You’ve set your cookie preferences.

GOV.UK Design System puts small files (known as ‘cookies’) on your computer.

These cookies are used across the GOV.UK Design System website.

We only set cookies when JavaScript is running in your browser and you’ve accepted them. If you choose not to run Javascript, the information on this page will not apply to you.

Find out how to manage cookies from the Information Commissioner's Office.

We use an essential cookie to remember when you accept or reject cookies on our website.

We use Google Analytics software to understand how people use the GOV.UK Design System. We do this to help make sure the site is meeting the needs of its users and to help us make improvements.

We do not collect or store your personal information (for example your name or address) so this information cannot be used to identify who you are.

We do not allow Google to use or share our analytics data.

Google Analytics stores information about:

These cookies may be set by third party websites and do things like measure how you view YouTube videos.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/get-started/production/

**Contents:**
- Production
- Include GOV.UK Frontend in your project
  - Option 1: install using npm
  - Option 2: include compiled files
- Start using the GOV.UK page template
- Styling page elements
- Using components
- Need help?

This guide explains how to set up your project so you can start using the styles and coded examples in the GOV.UK Design System in production.

To start using GOV.UK styles, components and patterns contained here, you’ll need to include GOV.UK Frontend in your project.

There are 2 ways to include GOV.UK Frontend in your project. You can either install it using node package manager (npm) or include the compiled files in your application.

We recommend installing GOV.UK Frontend using npm.

Using this option, you will be able to:

If your project does not use npm, or if you want to try out GOV.UK Frontend in your project without installing it through npm, you can download and include compiled stylesheets, JavaScript and the asset files.

Using this option, you will be able to include all the CSS and JavaScript of GOV.UK Frontend in your project.

You will not be able to:

You can set up a basic page that is consistent with GOV.UK branding by using the GOV.UK page template.

The Design System provides CSS classes for styling content, instead of global styles.

The class names follow the Block Element Modifier (BEM) naming convention. This can look a bit daunting at first, but it makes robust code that’s easy to maintain.

Explore the Styles section of the Design System to see what classes are available.

The components in the Design System are designed to be accessible and responsive.

You can use them in your live application as either:

You can get the code from the HTML or Nunjucks tabs below any examples:

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: button
```

Example 2 (jsx):
```jsx
<button type="submit" class="govuk-button" data-module="govuk-button">
  Save and continue
</button>
```

Example 3 (html):
```html
<button type="submit" class="govuk-button" data-module="govuk-button">
  Save and continue
</button>
```

Example 4 (json):
```json
{% from "govuk/components/button/macro.njk" import govukButton %}

{{ govukButton({
  text: "Save and continue"
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/get-started/prototyping/

**Contents:**
- Prototyping
- Before you start
- Styling page elements
- Using components
- Using Nunjucks macros
- Need help?

This guide explains how to create prototypes using the GOV.UK Design System and GOV.UK Prototype Kit.

To make prototypes you will need to install version 7 or later of the GOV.UK Prototype Kit which has been built to work with the Design System.

Version 7 of the Prototype Kit works in the same way as previous versions except that it uses a new frontend framework called GOV.UK Frontend.

This means that any code that you copy across from old prototypes will not display correctly. Instead, you should use the code provided in the Design System.

The Design System provides lots of new CSS classes for styling page elements, so you should not need to write as much of your own Sass or CSS.

Explore the Styles section of the Design System to see what classes are available and how to apply them.

Components are reusable parts of the user interface, like buttons, text inputs and checkboxes. The components in the Design System are designed to be accessible and responsive.

There are 2 ways to use components in the Design System. You can either use HTML or a Nunjucks macro.

You can copy the code from the HTML or Nunjucks tabs below any examples:

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

A Nunjucks macro is a simple template that generates more complex HTML. However, macros are more sensitive to mistakes than HTML, so it’s worth saving and previewing.

When using Nunjucks macros in the Prototype Kit leave out the first line that starts with {% from ....

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: button
```

Example 2 (jsx):
```jsx
<button type="submit" class="govuk-button" data-module="govuk-button">
  Save and continue
</button>
```

Example 3 (html):
```html
<button type="submit" class="govuk-button" data-module="govuk-button">
  Save and continue
</button>
```

Example 4 (json):
```json
{% from "govuk/components/button/macro.njk" import govukButton %}

{{ govukButton({
  text: "Save and continue"
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/get-started/

**Contents:**
- Get started
- Getting started with the GOV.UK brand refresh
- Using styles, components and patterns
- GitHub discussions about styles, components and patterns
- Setup guides
- How to guides

The examples in the GOV.UK Design System come with code to make it easy for you to use them in your project.

There are guides to getting started:

In June 2025, we made updates to the Design System to support a wider refresh of the GOV.UK brand. These include new features in GOV.UK Frontend to help service teams implement GOV.UK’s refreshed brand.

When you set up a new service using GOV.UK Frontend, you’ll need to implement the refreshed brand as part of getting started.

One simple way to do this is to add a govukRebrand global to your Nunjucks environment, with a value of true.

This global value makes the affected components use new styles for the brand refresh and display updated assets (such as the refreshed logo in the GOV.UK header component and the crown in the GOV.UK footer component).

We also offer several other ways to do this depending on the code in your service.

To see more details and how to update, see the release notes for GOV.UK Frontend v5.10.0

When we publish new styles, components or patterns we include details of how and when it’s been tested in user research. This should help you decide whether it’s something you can use or adapt for your service.

You can ask questions or share your research by joining the discussion on GitHub. There are links at the end of each style, component and pattern page - under the ‘Help improve this page’ heading.

Bear in mind that ideas discussed on GitHub may not have been tested. You can use them as a starting point, but it’s important to carry out user research to check that they work for your service. Then when you’ve carried out your user research, add your findings to the relevant discussion.

GitHub discussions are open to everyone, including members of the public. The views expressed there are the views of individuals and not the views of the GOV.UK Design System team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/community/roadmap/

**Contents:**
- Roadmap
- Recently shipped
- Working on now
- Coming up next
- Future plans
- Need help?

This roadmap shows what we’re working on and planning to do.

Some things on the roadmap might change – the purpose is to tell you what’s coming up and help service teams prepare and plan their own work.

See our GitHub team board for more details on our plans and day-to-day activities.

Last updated 14 January 2026.

We’ve released GOV.UK Frontend v5.14.0. This release allows you to remove content licence information from the GOV.UK footer if your service does not provide information under the Open Government Licence (OGL). It also provides a fix for a bug in the VoiceOver screen reader software that affects the menu toggle in the Service navigation component.

In October 2025, we released GOV.UK Frontend v5.13.0, which introduced new Sass functions to help write @media and @container queries, mixins and functions whilst still using custom breakpoints or GOV.UK Frontend’s $govuk-breakpoints setting.

In September 2025, we released GOV.UK Frontend v5.12.0, which introduced a new mixin you can use to style the focus state if you’re building your own form input components.

In June 2025, we released GOV.UK Frontend v5.11.0, which includes improvements to the Service navigation component, making it easier to use on mobile devices and offering a new inverse colour option. We also added deprecation warnings for code built with the LibSass library.

In May 2025, we released GOV.UK Frontend v5.10.0 (and later fix versions) and GOV.UK Frontend v4.10.0. These are the first steps towards refreshing the GOV.UK brand across government services.

We’re getting ready to:

If you’ve got a question about the GOV.UK Design System, contact the team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/get-started/new-type-scale/

**Contents:**
- Updating your service to use the new type scale
- Changes we’ve made
- How to use the new type scale
- Testing your service against the new type scale
- Need help?

The GOV.UK Design System team has updated the GOV.UK Frontend type scale. This new scale is an available option to use now, but will be enforced by default in GOV.UK Frontend version 6.0.0. Here’s how to use it, what’s changed and what to expect when implementing it into your service.

The new type scale includes the following changes from the previous scale:

Read more about this work and why we’re updating our type scale.

You can opt into the new scale by setting the feature flag variable $govuk-new-typography-scale at the root of your service’s Sass to true:

This will automatically use the new type scale. You do not need to change any of your Sass to use the new scale.

If your service uses custom elements made using GOV.UK Frontend, test your service against the new type scale to assess if you need to make any adjustments. Some key things to look for are:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (bash):
```bash
$govuk-new-typography-scale: true;
```

Example 2 (scss):
```scss
$govuk-new-typography-scale: true;
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/community/share-research-findings/

**Contents:**
- Share findings about your users
- Where to add findings
  - Share information responsibly
  - Share findings publicly on GitHub
  - Share findings by contacting the team directly
- Research template
- Acting on feedback
- Need help?

We want to hear how users experience styles, components and patterns in your service – it helps us improve the Design System. You can do this by taking part in discussions on GitHub.

Useful findings to share might be things like:

Your service might be in the alpha or beta phases, or you might be iterating the service after going live.

Feedback from any phase helps us iterate the Design System in line with evolving user needs.

You can share your findings with us either publicly or privately. We strive to work in the open as much as possible, but we understand that you may not feel comfortable sharing your findings in a public forum.

You must get informed consent from your participants before you can share findings of any research they’ve participated in.

In addition, remember that all the information on GitHub is open to the public. Do not share any personally identifiable information about your participants or sensitive information about your service, either on GitHub or privately with us.

You can find our list of discussions on GitHub. There are 2 tabs, each showing a list of discussion pages about:

Feedback on both is useful to us. You’ll need to create a GitHub account to add comments.

Select the thing you want to share findings about. If what you’re looking for is not on the list, read about how to propose a component or pattern.

Once you’ve selected the right discussion, use the template below to add your findings.

If you do not want to use GitHub or would rather share your findings privately, you can contact the team directly either by email or by sending a direct message on Slack.

Use this template to give the community useful context about your findings. Copy and paste it into the GitHub comments box and add your findings.

You can edit your comment after you post it, so do not worry if you get something wrong or want to change it later.

Community members might respond to your findings on GitHub. Feel free to take part in the conversation.

For example, you could:

You’ll usually be subscribed to get notifications from GitHub when there’s a new comment in the discussion. Find out how to check your notification settings in GitHub.

The Design System team reads all new comments on our GitHub pages. We do not usually act immediately on feedback – we need to grow a clear body of evidence before we can be sure that something is a problem.

Even if your findings do not lead to a change to the Design System, it’s really useful to share anyway. People across government read the discussions on GitHub to see how others have approached things and what they’ve learned.

We’ll prioritise improvements to an existing part of the Design System if we see repeated evidence that it’s not working well. It depends on the severity of the issue, but we will usually investigate something if we hear similar findings from 4 or more different services. We also make iterative improvements where we can, but we’ll prioritise fixing known issues first.

Most major additions to the Design System team are chosen through a regular prioritisation process with the community. Read a blog post about how we prioritise new additions to the Design System.

We share the chosen priorities on the Upcoming components and patterns page.

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (markdown):
```markdown
## Insights

What are your insights about how people use the style, pattern or component?

Try to include:
- how it helped or hindered users’ journeys, using specific observations
- any metrics or hypotheses that helped you measure success
- screenshots of how you implemented it in your service

## Methods

Give us some context and briefly explain how you gathered the findings.

Try to include:
- which service you used the pattern or component in
- when you did your user research or test
- whether it was a qualitative or quantitative study
- whether you tested with users with access needs, noting any assistive technologies they used

## More information

Add links to any prototypes or research documents.
```

Example 2 (markdown):
```markdown
## Insights

What are your insights about how people use the style, pattern or component?

Try to include:
- how it helped or hindered users’ journeys, using specific observations
- any metrics or hypotheses that helped you measure success
- screenshots of how you implemented it in your service

## Methods

Give us some context and briefly explain how you gathered the findings.

Try to include:
- which service you used the pattern or component in
- when you did your user research or test
- whether it was a qualitative or quantitative study
- whether you tested with users with access needs, noting any assistive technologies they used

## More information

Add links to any prototypes or research documents.
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/community/

**Contents:**
- Community
- Sign up to our mailing list
- Join the conversation
  - Chat with us on Slack
  - Discuss and give feedback
  - Share your examples and research
  - Propose a change to pages
- Attend our events
  - Design systems monthly catchup
  - Join a Workshop

Everyone can help improve the Design System by joining our community discussions, events and co-design collaborations.

We depend on a strong cross-government community to ensure the Design System includes the latest research, design and development to represent and be relevant for its users. Read our community principles.

Find out when we announce new events, workshops and ask for help from our community.

Here’s a few places to join the discussions that help shape the Design System.

If you work in government, find us on the #govuk-design-system Slack channel to get support, give us feedback or share your work with us.

Tell us your experience using our components and patterns. Look for the ‘Help improve this page’ section at the end of each page to see its issue discussion, or see a list of all discussions.

We want to hear how existing components and patterns perform in your service, not just what we’re working on. Follow our research template to share findings about your users.

Anyone can suggest an improvement, report a bug or correct an error on our pages. Look for the ‘Help improve this page’ section at the end of each page to propose a change using GitHub.

Join one of our regular events where we share ideas and work together to solve common problems affecting service teams.

Every month, we host an informal catchup with our community.

Hosted on Zoom, the call usually includes a show and tell from the Design System team and contributors, followed by group discussions where everyone can participate.

Sign up to our mailing list to find out when we announce the next call, so you can register.

We often organise workshops to gather ideas and feedback about work we’re doing, particularly when we know it will affect service teams. If you’d like to help the next time we do, sign up to our mailing list.

Every year, we host an online conference to collaborate and share knowledge about design systems with like-minded people, covering topics like accessibility, community and decision-making.

Design System Day 2023 took place on 10 and 11 October. View videos, session information and speaker biographies from the event.

We’ve also formed cross-government groups to co-design new additions to the Design System. They’re open to everyone that’s interested in working with us.

Help us explore best practices for the use of maps across the public sector so we can make them more accessible and consistent.

Join the Maps Slack group.

If you’d like to take a bigger role to bring a new component or pattern into the Design System, the Design System team can support you. The team can also work with you to ‘upstream’ something you’ve already built into the Design System.

Learn how the Design System working group reviews and approves components and patterns to confirm they meet the contribution criteria.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/community/propose-a-content-change-using-github/

**Contents:**
- Propose a content change using GitHub
- 1. Go to the page you want to edit
- 2. Edit the page file
- 3. Propose your change
- 4. Confirm your changes
- 5. Create a pull request
- 6. Wait for the team to review your pull request
- Need help?

The GOV.UK Design System team uses a service called GitHub to manage content in the GOV.UK Design System.

This guide explains how to propose a change to the Design System’s content. You’ll need a GitHub account to do this.

If you do not have one already, you can create a GitHub account for free.

If you get stuck whilst following these steps and you need help, you can:

At the bottom of every page in the Design System you will find a section called ‘Help improve this page’.

Follow the link to propose a change to the page. This will take you to the page’s Markdown file.

You might be told you need to fork the Design System repository to make changes. This is nothing to worry about. It just means you’re making a copy of the Design System that you can edit. Select “fork this repository and propose changes” to continue.

Edit the Markdown to make your change.

Here is an example showing how to update the description of the checkboxes component.

In this example, the uppercase ‘C’ on the word ‘Checkbox’ has been changed to lowercase.

Once you’re happy, find the section called ‘Propose file change’ at the bottom of the page.

Add a short description explaining the reason for your change in the first field. This information will be added to the file’s changelog. Try to be as clear as possible, to help future users understand the update.

If you need to provide more information about your change, you can add more detail in the larger field below.

When you are happy with your description, select ‘propose file change’. You’ll have a chance to review and confirm your changes on the next page.

You’ll be shown a confirmation page where you can review the changes you’ve made.

If you spot a mistake, you can go back to the previous page and correct it.

If you are happy with your changes, select ‘Create pull request’. You’ll have one more chance to review your change on the next page before you submit it to the GOV.UK Design System team to review.

A pull request is a request to the GOV.UK Design System team to add (‘pull’) your changes into the project and publish them in the Design System.

Once you’ve created a pull request, your proposed change and any comments you’ve written will be publicly visible meaning that anyone can see them on GitHub.

You’ll see the description you entered in step 3 and can add some additional information if you want to.

Once you’re happy, select ‘create pull request’.

The GOV.UK Design System team will be notified of your suggestion and will review it.

The team will either:

If you’ve got a question about the GOV.UK Design System, contact the team.

---
