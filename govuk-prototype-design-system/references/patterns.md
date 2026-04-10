# Govuk-Design-System - Patterns

**Pages:** 19

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/contact-a-department-or-service-team/

**Contents:**
- Help users to Contact a department or service team
- When to use this pattern
- How it works
  - Social media
  - Write phone numbers in the GOV.UK style
  - Explain any charges
  - Give opening hours
  - Tell users how long they’ll have to wait
  - Inset contact information
  - Expanding contact information

Give users contact information within your service.

Use this pattern whenever you need to help users contact your team or department. Carry out contextual user research to decide exactly where to use this pattern in a page or service.

Read about how and why to set up user support in the GOV.UK Service Manual.

Order contact channels based on what research shows your users need, and what your service or department can best support.

Show contact channels in the same order throughout your service. This helps users to find what they need more easily.

If you have social media channels:

See the GOV.UK style for writing phone numbers.

Tell users if they might have to pay to use any of your contact channels.

For phone call charges, link to the GOV.UK page on call charges. Include the link after the contact channels list and opening hours.

Follow the GOV.UK style guide format for time ranges and date ranges.

Explain any exceptions, like bank holidays, or days of the week when your opening hours are different.

For example, ‘Monday to Friday, 9am to midday and 2pm to 4:30pm (closed on bank holidays)’ or ‘24-hour service’.

Tell users when you’ll respond to them. This helps users choose which contact channel to use.

For example, tell users how long it’ll usually take to:

Use the Inset text component to display contact information when you want to differentiate it from the content that surrounds it.

If contact information is less important than other content on a page, you can enclose contact information inside the Details component to avoid distracting users.

For example, if you need to provide contact information at the bottom of a form page for users who need help completing the form.

Only do this when there’s a lot of contact information to display. When there are only 1 or 2 lines, include the contact information within the body of the page.

This pattern was originally contributed by a team at the Government Digital Service (GDS). The team tested this pattern as part of a government campaign. They ran 2 rounds of research with 12 participants in total.

The examples and guidance here are based on patterns used by the Legal Aid Agency (LAA) and HM Courts & Tribunals Service (HMCTS).

Research is needed to work out:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: contact a department or service team
```

Example 2 (jsx):
```jsx
<h2 class="govuk-heading-m">Get help with your application</h2>
<ul class="govuk-list">
  <li>Phone: 020 7946 0101</li>
  <li>Monday to Friday, 9am to 5pm (except public holidays)</li>
</ul>
<p class="govuk-body">
  <a class="govuk-link" href="#">Find out about call charges</a>
</p>
```

Example 3 (html):
```html
<h2 class="govuk-heading-m">Get help with your application</h2>
<ul class="govuk-list">
  <li>Phone: 020 7946 0101</li>
  <li>Monday to Friday, 9am to 5pm (except public holidays)</li>
</ul>
<p class="govuk-body">
  <a class="govuk-link" href="#">Find out about call charges</a>
</p>
```

Example 4 (unknown):
```unknown
Open this example in a new tab: all contact information – contact a department or service team
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/bank-details/

**Contents:**
- Ask users for Bank details
- When to use this pattern
- How it works
  - Do not ask users for their account type
  - Asking for building society roll numbers
  - Allow different formats for the sort code
  - Use a branching question if users can choose how to get paid
  - International bank account details
  - Error messages
    - If the name on the account is empty

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Follow this pattern if you need users to provide their bank details so you can pay them.

Only ask for bank details securely within your service. For example, do not ask users to send their bank details by email.

This pattern does yet not cover asking users for bank details so they can pay by Direct Debit.

If your service lets users set up Direct Debit payments, first check if you can use GOV.UK Pay.

Include extra fields if your payment service provider needs additional information.

Do not ask users if they have a bank account or building society account as not all users know this.

If your service does not support building society accounts, remove building society from the content and do not ask for a roll number.

Roll numbers are only used by some building societies for certain types of account, so make this field optional.

However, you need a user’s roll number when they have one. This is why the label says ‘(if you have one)’.

Let users enter their sort code in whatever format is familiar to them. Allow additional spaces, hyphens and dashes.

Use one input for the sort code. It allows users to enter their sort code more quickly, and avoids them needing to read and understand multiple input labels.

Not everyone has a bank account or wants to share their account details online.

Let users choose to get paid by an alternative method.

Adapt this question depending on what payment options your users need and what your service can support.

If you expect your users will have a non-UK bank account, you’ll need to:

If you expect your users to have a non-UK bank account, give them an option to select this.

International bank accounts require different fields to sort code and account number.

Different countries ask for additional details. This guidance does not cover all possibilities. You will need to research what information is needed by the countries your service supports.

Only show the fields that relate to that country.

Most countries need the IBAN and BIC, sometimes known as the SWIFT code.

Error messages should be styled like this:

Make sure errors follow the guidance in the Error message component and have specific error messages for specific error states.

Say ‘Enter the name on the account’.

Say ‘Enter a sort code’.

Say ‘Enter a valid sort code like 309430’.

Say ‘Enter an account number’

Say ‘Enter a valid account number like 00733445’.

Say ‘Account number must be between 6 and 8 digits’.

Say ‘Building society roll number must be between 1 and 18 characters’.

Say ‘Building society roll number must only include letters a to z, numbers, hyphens, spaces, forward slashes and full stops’.

This pattern was originally contributed by a team at the Ministry of Justice.

It has not been tested in user research yet. It’s closely based on the pattern used by GOV.UK Pay, and patterns used by the following government services.

Department for Work and PensionsUniversal CreditGet Jobseeker’s AllowanceGet your State Pension

HM Revenue & CustomsRegister your anti-money laundering supervisionTax-Free Childcare

Office of the Public GuardianClaim a power of attorney refund

Ministry of JusticeClaim for costs of a child’s funeral

If you’ve used this pattern, get in touch to share your user research findings.

The team that developed this pattern only found one service, Claim power of attorney refund, that warns users their bank details will be hidden for their security.

But GoCardless says to display a user’s bank details again before the user submits them.

Some users with older bank or building society accounts might have account numbers that are 9 or 10 digits long. Research is needed to confirm that these users know how to shorten their account number to fit into the field.

More research is also needed on:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: bank details
```

Example 2 (jsx):
```jsx
<h1 class="govuk-heading-l">Bank or building society account details</h1>
<div class="govuk-form-group">
  <label class="govuk-label" for="name-on-the-account">
    Name on the account
  </label>
  <input class="govuk-input" id="name-on-the-account" name="nameOnTheAccount" type="text" spellcheck="false" autocomplete="name">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="sort-code">
    Sort code
  </label>
  <div id="sort-code-hint" class="govuk-hint">
    Must be 6 digits long
  </div>
  <input class="govuk-input govuk-input--width-5 govuk-input--extra-letter-spacing" id="sort-code" name="sortCode" type="text" spellcheck="false" aria-describedby="sort-code-hint" inputmode="numeric">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="account-number">
    Account number
  </label>
  <div id="account-number-hint" class="govuk-hint">
    Must be between 6 and 8 digits long
  </div>
  <input class="govuk-input govuk-input--width-10 govuk-input--extra-letter-spacing" id="account-number" name="accountNumber" type="text" spellcheck="false" aria-describedby="account-number-hint" inputmode="numeric">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="roll-number">
    Building society roll number (if you have one)
  </label>
  <div id="roll-number-hint" class="govuk-hint">
    You can find it on your card, statement or passbook
  </div>
  <input class="govuk-input govuk-input--width-10 govuk-input--extra-letter-spacing" id="roll-number" name="rollNumber" type="text" spellcheck="false" aria-describedby="roll-number-hint">
</div>
<button type="submit" class="govuk-button" data-module="govuk-button">
  Continue
</button>
```

Example 3 (html):
```html
<h1 class="govuk-heading-l">Bank or building society account details</h1>
<div class="govuk-form-group">
  <label class="govuk-label" for="name-on-the-account">
    Name on the account
  </label>
  <input class="govuk-input" id="name-on-the-account" name="nameOnTheAccount" type="text" spellcheck="false" autocomplete="name">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="sort-code">
    Sort code
  </label>
  <div id="sort-code-hint" class="govuk-hint">
    Must be 6 digits long
  </div>
  <input class="govuk-input govuk-input--width-5 govuk-input--extra-letter-spacing" id="sort-code" name="sortCode" type="text" spellcheck="false" aria-describedby="sort-code-hint" inputmode="numeric">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="account-number">
    Account number
  </label>
  <div id="account-number-hint" class="govuk-hint">
    Must be between 6 and 8 digits long
  </div>
  <input class="govuk-input govuk-input--width-10 govuk-input--extra-letter-spacing" id="account-number" name="accountNumber" type="text" spellcheck="false" aria-describedby="account-number-hint" inputmode="numeric">
</div>
<div class="govuk-form-group">
  <label class="govuk-label" for="roll-number">
    Building society roll number (if you have one)
  </label>
  <div id="roll-number-hint" class="govuk-hint">
    You can find it on your card, statement or passbook
  </div>
  <input class="govuk-input govuk-input--width-10 govuk-input--extra-letter-spacing" id="roll-number" name="rollNumber" type="text" spellcheck="false" aria-describedby="roll-number-hint">
</div>
<button type="submit" class="govuk-button" data-module="govuk-button">
  Continue
</button>
```

Example 4 (json):
```json
{% from "govuk/components/button/macro.njk" import govukButton %}
{% from "govuk/components/input/macro.njk" import govukInput %}

<h1 class="govuk-heading-l">Bank or building society account details</h1>

{{ govukInput({
  label: {
    text: "Name on the account"
  },
  id: "name-on-the-account",
  name: "nameOnTheAccount",
  autocomplete: "name",
  spellcheck: false
}) }}

{{ govukInput({
  label: {
    text: "Sort code"
  },
  classes: "govuk-input--width-5 govuk-input--extra-letter-spacing",
  hint: {
    text: "Must be 6 digits long"
  },
  id: "sort-code",
  name: "sortCode",
  inputmode: "numeric",
  spellcheck: false
}) }}

{{ govukInput({
  label: {
    text: "Account number"
  },
  classes: "govuk-input--width-10 govuk-input--extra-letter-spacing",
  hint: {
    text: "Must be between 6 and 8 digits long"
  },
  id: "account-number",
  name: "accountNumber",
  inputmode: "numeric",
  spellcheck: false
}) }}

{{ govukInput({
  label: {
    text: "Building society roll number (if you have one)"
  },
  classes: "govuk-input--width-10 govuk-input--extra-letter-spacing",
  hint: {
    text: "You can find it on your card, statement or passbook"
  },
  id: "roll-number",
  name: "rollNumber",
  spellcheck: false
}) }}

{{ govukButton({
  text: "Continue"
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/confirm-a-phone-number/

**Contents:**
- Help users to Confirm a phone number
- When to use this pattern
- How it works
  - When the user creates an account
  - When the user signs in
  - Domain-bound codes
  - Error messages
  - Technical security measures
- Research on this pattern
  - Services using this pattern

Check that a user has access to a specific mobile phone number using a security code sent by text message.

Ask the user to enter a security code when they need to sign in or complete a higher-risk task, such as changing a password.

Asking the user to enter a security code sent to their mobile phone gives a second layer of security over only asking for a password.

You can ask for a security code every time a user signs in or only once per device, depending on the risk level of your service.

Send and ask the user for the security code when they:

When the user creates an account, ask for their password and mobile phone number at the same time. Make it clear if you’ll only use the mobile number for sending security codes, or if you’ll also use it for other purposes.

After saving the user’s password and mobile phone number, verify their mobile phone number by sending them a text message with a 5 digit code in this format:

Then ask the user to enter this code:

Let the user enter the code in whatever format is familiar to them. Allow additional spaces, hyphens and dashes.

Give a time limit of 15 minutes for the user to enter the code – the code should expire after this time limit.

If the user enters an expired code that was sent more than:

If the user follows the ‘Not received a text message?’ link, allow them to check which mobile number they entered, and to change it if necessary. This prevents the user becoming stuck if they entered a mobile number incorrectly. Do not allow the user to change the number when they’re signing in.

When the user requests a new code, send them a new one. The new code should have its 15 minute time limit. The previous code should remain valid within its original time limit.

When the user returns to your service, verify their password first. Once they have entered this correctly, send a text message to their mobile phone with a 5 digit code in this format:

Ask the user to enter this code. Use the same pattern and time limit as when creating an account.

If they follow the ‘Not received a text message?’ link, show them a page allowing them to request a new code. Do not reveal the mobile number you sent it to.

You should tell the user what to do if they no longer have access to the phone used to sign up.

For example, you might tell them to contact a support address.

You can also follow the domain-bound codes standard. This improves security by restricting the code to a specific domain.

Include the domain of the service on a new line, prefixed with an @, followed by a # symbol and the code, like this:

Style error messages like this:

If the user does not enter enough digits:Say ‘You’ve not entered enough numbers, the code must be 5 numbers’.

If the user enters too many digits:Say ‘You’ve entered too many numbers, the code must be 5 numbers’.

If the user enters non-numeric characters, other than spaces:Say ‘The code must be 5 numbers’.

If the code has expired, show this message:

If the code was sent more than 2 hours ago, show the ‘incorrect security code’ message.

Use technical measures to prevent automated attacks. For example, add a time delay after 10 incorrect number entries.

Set up monitoring for potentially malicious behaviour, such as activity from unexpected geographical areas.

Read the National Cyber Security Centre’s guidance on multi-factor authentication.

This pattern has been used in a number of services, including the following:

Government Digital ServiceGOV.UK NotifyGOV.UK Pay

Department for Work and PensionsDWP Authenticate

Home OfficeEU Settlement Service

Office for Product Safety and StandardsProduct Safety Database

We need more research to know whether it’s useful to partially show the user the phone number that the security code was sent to.

If you’ve used this pattern, get in touch to share your user research findings.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: confirm a phone number
```

Example 2 (jsx):
```jsx
<h1 class="govuk-heading-l">Check your phone</h1>
<p class="govuk-body">We’ve sent you a text message with a security code.</p>
<div class="govuk-form-group">
  <label class="govuk-label" for="security-code">
    Security code
  </label>
  <input class="govuk-input govuk-input--width-4 govuk-input--extra-letter-spacing" id="security-code" name="securityCode" type="text" autocomplete="one-time-code" inputmode="numeric">
</div>
<button type="submit" class="govuk-button" data-module="govuk-button">
  Continue
</button>
<p class="govuk-body"><a href="#" class="govuk-link">Not received a text message?</a></p>
```

Example 3 (html):
```html
<h1 class="govuk-heading-l">Check your phone</h1>
<p class="govuk-body">We’ve sent you a text message with a security code.</p>
<div class="govuk-form-group">
  <label class="govuk-label" for="security-code">
    Security code
  </label>
  <input class="govuk-input govuk-input--width-4 govuk-input--extra-letter-spacing" id="security-code" name="securityCode" type="text" autocomplete="one-time-code" inputmode="numeric">
</div>
<button type="submit" class="govuk-button" data-module="govuk-button">
  Continue
</button>
<p class="govuk-body"><a href="#" class="govuk-link">Not received a text message?</a></p>
```

Example 4 (json):
```json
{% from "govuk/components/input/macro.njk" import govukInput %}
{% from "govuk/components/button/macro.njk" import govukButton %}

<h1 class="govuk-heading-l">Check your phone</h1>

<p class="govuk-body">We’ve sent you a text message with a security code.</p>

{{ govukInput({
  label: {
    text: "Security code"
  },
  id: "security-code",
  name: "securityCode",
  type: "text",
  autocomplete: "one-time-code",
  classes: "govuk-input--width-4 govuk-input--extra-letter-spacing",
  inputmode: "numeric"
}) }}

{{ govukButton({
  text: "Continue"
}) }}

<p class="govuk-body"><a href="#" class="govuk-link">Not received a text message?</a></p>
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/phone-numbers/

**Contents:**
- Ask users for Phone numbers
- When to use this pattern
- How it works
  - Allow different formats
  - Validate phone numbers
  - Use the autocomplete attribute
  - Error messages
    - If the phone number is not in the correct format and there is no example
    - If the phone number is not in the correct format and there is an example
  - Make it clear what type of phone number you need

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Only collect phone numbers from people if you genuinely need them. Not everyone has or can use a phone, so make sure you give users a choice about how they can be contacted.

Let users enter phone numbers in whatever format is familiar to them. Allow for additional spaces, hyphens, dashes and brackets, and be able to accommodate country and area codes.

You should validate phone numbers so you can let users know if they have entered one incorrectly. Google’s libphonenumber library can validate phone numbers from most countries.

Use the autocomplete attribute on phone number inputs. This lets browsers autofill the information on a user’s behalf if they’ve entered it previously.

To do this, set the autocomplete attribute to tel, as shown in the HTML and Nunjucks tabs in the examples on this page.

If you are working in production you’ll need to do this to meet WCAG 2.2 success criterion 1.3.5 Identify input purpose.

You will not normally need to use the autocomplete attribute in prototypes, as users will not generally be using their own devices.

Error messages should be styled like this:

Make sure errors follow the guidance in the Error message component and have specific error messages for specific error states.

Say ‘Enter a phone number, like 01632 960 001, 07700 900 982 or +44 808 157 0192’.

Say ‘Enter a phone number in the correct format’.

Use the form label or hint text to tell users if you specifically need a UK, international or mobile phone number.

If you wish to include an example phone number (in hint text for example), Ofcom maintains a list of numbers that are reserved for use in media. These are:

Tell users why you might contact them and when.

It’s possible to mark up phone numbers as links, like this:

However, doing this will style phone numbers as links, which is confusing on devices that do not support phone calls.

It might also not be necessary - some modern mobile browsers automatically detect phone numbers and display them as links anyway.

If you do need to mark up your phone numbers as links, for example, to support a device that cannot automatically detect them, make sure they do not display as links on devices that cannot make calls.

When you look at your service’s user journey, remember that phone numbers as links might behave in unexpected ways for the user. For example, unless the user sets a default app to handle tel: links, some browsers and operating systems will automatically start a setup process.

See the GOV.UK style for writing telephone numbers.

Avoid ‘input masking’, or showing placeholder answer, because it makes it harder for users to:

The GOV.UK Notify team have observed some users becoming confused when presented with a reformatted version of a phone number that they provided, for example, with the +44 country code added.

More research is needed on the best way to handle:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: phone numbers
```

Example 2 (jsx):
```jsx
<div class="govuk-form-group">
  <label class="govuk-label" for="phone-number">
    UK phone number
  </label>
  <input class="govuk-input govuk-input--width-20" id="phone-number" name="phoneNumber" type="tel" autocomplete="tel">
</div>
```

Example 3 (html):
```html
<div class="govuk-form-group">
  <label class="govuk-label" for="phone-number">
    UK phone number
  </label>
  <input class="govuk-input govuk-input--width-20" id="phone-number" name="phoneNumber" type="tel" autocomplete="tel">
</div>
```

Example 4 (json):
```json
{% from "govuk/components/input/macro.njk" import govukInput %}

{{ govukInput({
  label: {
    text: "UK phone number"
  },
  id: "phone-number",
  name: "phoneNumber",
  type: "tel",
  autocomplete: "tel",
  classes: "govuk-input--width-20"
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/question-pages/

**Contents:**
- Question pages
- When to use this pattern
- How it works
  - Back link
  - Page headings
    - Start by asking one question per page
    - Hint text
    - Asking complex questions without using hint text
    - Asking multiple questions on a page
  - Continue button

This pattern explains when to use question pages and what elements they need to include.

Follow this pattern whenever you need to ask users questions within your service.

You should make sure you know why you’re asking every question and only ask users for information you really need.

To help you work out what to ask, you can carry out a question protocol.

If you ask for optional information:

Never mark mandatory fields with asterisks.

On every question page you should:

Read more about designing good questions in the GOV.UK Service Manual.

Question pages must include a:

If research shows it’s helpful for users, you can also include a progress indicator.

Make sure to only ask for a piece of information once within a single journey. Whenever possible, do not ask a user to re-enter information they’ve already provided.

If the same type of information is needed more than once, make it easier to reuse previously entered answers through one of these methods:

Some users do not trust browser back buttons when they’re entering data.

Always include a Back link component at the top of question pages to reassure them it’s possible to go back and change previous answers.

However, do not break the browser back button. Make sure it takes users to the previous page they were on, in the state they last saw it.

An exception to this is when the user has performed an action they should only do once, like make a payment or complete an application. The browser back button should still work, but show the user a sensible message rather than let them perform the action again.

Page headings can be questions or statements.

Asking just one question per question page helps users understand what you’re asking them to do, and focus on the specific question and its answer.

To help you follow this approach, you can set the contents of a <legend> or <label> for a page’s input as the page heading. This is good practice as it means that users of screen readers will only hear the contents once.

Read more about why and how to set labels and legends as headings or see examples below.

A question page with a legend as the page heading:

A question page with a label as the page heading:

Do not use the same page heading across multiple pages.

The page heading should relate specifically to the information being asked for on the current page, not any higher-level section the page is part of.

If you need to show the high-level section, you can use the govuk-caption style.

For example, ‘About you’

You can also learn more about how starting with one thing per page helps users in the GOV.UK Service Manual.

Use hint text to show information that helps the majority of users answer the question, like how their information will be used, or where to find it.

Keep each hint to a single short sentence, without any full stops.

If you need to give a long, detailed explanation, do not use hint text. Screen readers will read out the entire text when users interact with the form element. This could frustrate users if the text is long.

Do not use links in hint text. While screen readers will read out the link text when describing the field, they usually do not tell users the text is a link.

If you’re asking a question that needs a detailed explanation, use:

Sometimes it makes sense to group a number of related questions on the same page.

User research will tell you when you can group pages together. For example, if you’re designing an internal service for government users who need to repeat and switch between tasks quickly.

If you need to ask for multiple related things on a page, use a statement as the heading.

You can style each <label> or <legend> to make the questions easier to scan. Read more about why and how to style labels and legends.

Make sure your ‘Continue’ button is:

Start by testing your form without a progress indicator to see if it’s simple enough that users do not need one.

Try improving the order, type or number of questions before adding a progress indicator. If people still have difficulty, try adding a simple step or question indicator like this one.

Only include the total number of questions if you can do so reliably. As the user moves through the form, make sure the indicator updates to tell them which question they are on and the total number remaining.

Do not use progress indicators that do all of the following:

An example of this looks like:

These can be problematic because they:

A number of GOV.UK services have removed this style of progress indicator without any negative effects. Read a blog post about how the Carer’s Allowance team removed a 12-step progress indicator with no effect on completion rates or times.

Avoid using range slider questions, where the user needs to click and drag a selector across a range of answers or values. These types of controls are difficult for some users to interact with.

If you do use a range slider, you must provide a method for selecting an answer that doesn’t rely on ‘click and drag’ movements. This relates to WCAG success criterion 2.5.1 Pointer Gestures.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: question pages
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <a href="#" class="govuk-back-link">Back</a>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <form action="/form-handler" method="post" novalidate>
          <div class="govuk-form-group">
            <fieldset class="govuk-fieldset">
              <legend class="govuk-fieldset__legend govuk-fieldset__legend--l">
                <h1 class="govuk-fieldset__heading">
                  Where do you live?
                </h1>
              </legend>
              <div class="govuk-radios" data-module="govuk-radios">
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive" name="whereDoYouLive" type="radio" value="england">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive">
                    England
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-2" name="whereDoYouLive" type="radio" value="scotland">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-2">
                    Scotland
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-3" name="whereDoYouLive" type="radio" value="wales">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-3">
                    Wales
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-4" name="whereDoYouLive" type="radio" value="northern-ireland">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-4">
                    Northern Ireland
                  </label>
                </div>
              </div>
            </fieldset>
          </div>
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Continue
          </button>
        </form>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <a href="#" class="govuk-back-link">Back</a>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <form action="/form-handler" method="post" novalidate>
          <div class="govuk-form-group">
            <fieldset class="govuk-fieldset">
              <legend class="govuk-fieldset__legend govuk-fieldset__legend--l">
                <h1 class="govuk-fieldset__heading">
                  Where do you live?
                </h1>
              </legend>
              <div class="govuk-radios" data-module="govuk-radios">
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive" name="whereDoYouLive" type="radio" value="england">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive">
                    England
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-2" name="whereDoYouLive" type="radio" value="scotland">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-2">
                    Scotland
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-3" name="whereDoYouLive" type="radio" value="wales">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-3">
                    Wales
                  </label>
                </div>
                <div class="govuk-radios__item">
                  <input class="govuk-radios__input" id="whereDoYouLive-4" name="whereDoYouLive" type="radio" value="northern-ireland">
                  <label class="govuk-label govuk-radios__label" for="whereDoYouLive-4">
                    Northern Ireland
                  </label>
                </div>
              </div>
            </fieldset>
          </div>
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Continue
          </button>
        </form>
      </div>
    </div>
  </main>
</div>
```

Example 4 (sql):
```sql
{% from "govuk/components/back-link/macro.njk" import govukBackLink %}
{% from "govuk/components/radios/macro.njk" import govukRadios %}
{% from "govuk/components/button/macro.njk" import govukButton %}

{% block beforeContent %}
  {{ govukBackLink({
    text: "Back"
  }) }}
{% endblock %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      <form action="/form-handler" method="post" novalidate>

        {{ govukRadios({
          name: "whereDoYouLive",
          fieldset: {
            legend: {
              text: "Where do you live?",
              isPageHeading: true,
              classes: "govuk-fieldset__legend--l"
            }
          },
          items: [
            {
              value: "england",
              text: "England"
            },
            {
              value: "scotland",
              text: "Scotland"
            },
            {
              value: "wales",
              text: "Wales"
            },
            {
              value: "northern-ireland",
              text: "Northern Ireland"
            }
          ]
        }) }}

        {{ govukButton({
          text: "Continue"
        }) }}
      </form>
    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/

**Contents:**
- Patterns
- Ask users for…
- Help users to…
- Pages

Patterns are best practice design solutions for specific user-focused tasks and page types.

All of the patterns in this section are supported by written guidance and contain coded examples where possible.

Patterns often use one or more components and explain how to adapt them to the context.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/email-addresses/

**Contents:**
- Ask users for Email addresses
- When to use this pattern
- How it works
  - Tell users why you want the email address
  - Make sure the field works for all of your users
  - Help users to enter a valid email address
  - Check the user has access to their email account
  - Error messages
    - If the email address is not in the correct format and there is no example
    - If the email address is not in the correct format and there is an example

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Follow this pattern whenever you need to capture an email address.

When asking users for their email address, you must:

You may also need to check that users have access to the email account they give you.

Make it clear what the email address will be used for so that:

If the email address field is part of a sign-in box, you do not need to say ‘We need your email so we can sign you in’.

Make sure the field can accommodate up to 254 characters, which is the longest an email address can be.

Help your users to enter a valid email address by:

You should also set the autocomplete attribute to email. This lets browsers autofill the email address on a user’s behalf if they’ve entered it previously.

If you are working in production you’ll need to do this to meet WCAG 2.2 success criterion 1.3.5 Identify input purpose. You will not normally need to use the autocomplete attribute in prototypes, as users will not generally be using their own devices.

The field should be wide enough for most users to see their entire email address once they have entered it. A good rule of thumb is to make sure you can see at least 30 characters at once. You can analyse your user data to refine this.

You can check for common misspellings of popular email providers, for example ‘homtail.com’ instead of ‘hotmail.com’. Warn users if you detect one, but allow them to proceed in case it’s a genuine email address.

Some services ask users to repeat their email address. Only do this if your user research shows it to be effective.

If email is an essential part of your service - for example to send a password reset - you can confirm whether the user has access to the email address they give you using an email confirmation loop.

However, these are disruptive and should be avoided as far as possible.

Error messages should be styled like this:

Make sure errors follow the guidance in the Error message component and have specific error messages for specific error states.

Say ‘Enter an email address in the correct format, like name@example.com’.

Say ‘Enter an email address in the correct format’.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: email addresses
```

Example 2 (jsx):
```jsx
<div class="govuk-form-group">
  <label class="govuk-label" for="email">
    Email address
  </label>
  <div id="email-hint" class="govuk-hint">
    We’ll only use this to send you a receipt
  </div>
  <input class="govuk-input" id="email" name="email" type="email" spellcheck="false" aria-describedby="email-hint" autocomplete="email">
</div>
```

Example 3 (html):
```html
<div class="govuk-form-group">
  <label class="govuk-label" for="email">
    Email address
  </label>
  <div id="email-hint" class="govuk-hint">
    We’ll only use this to send you a receipt
  </div>
  <input class="govuk-input" id="email" name="email" type="email" spellcheck="false" aria-describedby="email-hint" autocomplete="email">
</div>
```

Example 4 (json):
```json
{% from "govuk/components/input/macro.njk" import govukInput %}

{{ govukInput({
  label: {
    text: "Email address"
  },
  hint: {
    text: "We’ll only use this to send you a receipt"
  },
  id: "email",
  name: "email",
  type: "email",
  autocomplete: "email",
  spellcheck: false
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/service-unavailable-pages/

**Contents:**
- Service unavailable pages
- When to use this pattern
- How it works
  - General page
  - When you know when a service will be available
  - A link to another service
  - Service is closed for part of the year
    - After a service closes
    - Before a service opens
  - Service is closed forever

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Tell the user a service is unavailable on purpose. These are also known as 503 and shutter pages.

Use a service unavailable page when a service has been closed on purpose. This could be for a specific period of time or permanently.

If there is a problem with the service, use a There is a problem with the service page.

Have a general page in case you need to close a service and do not have time to update the page. As soon as you know when the service will be available, update the page.

The page should have:

Contact information should either be:

Have clear and concise content and do not use:

This is for a service like tax credit renewals.

Do not include any contact information.

This pattern was tested with 5 users. The user needs identified were to say:

More research is needed to find out:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: service unavailable pages
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Sorry, the service is unavailable</h1>
        <p class="govuk-body">
          You will be able to use the service from 9am on Monday 19&nbsp;November&nbsp;2018.
        </p>
        <p class="govuk-body">
          <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Sorry, the service is unavailable</h1>
        <p class="govuk-body">
          You will be able to use the service from 9am on Monday 19&nbsp;November&nbsp;2018.
        </p>
        <p class="govuk-body">
          <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 4 (jsx):
```jsx
{% set mainClasses = "govuk-main-wrapper--l" %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      <h1 class="govuk-heading-l">Sorry, the service is unavailable</h1>
      <p class="govuk-body">
        You will be able to use the service from 9am on Monday 19&nbsp;November&nbsp;2018.
      </p>
      <p class="govuk-body">
        <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
      </p>
    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/names/

**Contents:**
- Ask users for Names
- When to use this pattern
- How it works
  - Make sure the fields work for most of your users
  - Single or multiple name fields
  - Labelling name fields
    - Middle names
  - Use the autocomplete attribute on name fields
  - Do not spellcheck user’s names
  - Avoid asking for a person’s title

You should follow this pattern whenever you need to ask for a user’s name as part of your service.Only ask for people’s names if you need that information to deliver a service.

Make it as easy as possible for a user to enter their name.

Fields must be long enough to accommodate the names of your users. You should use population data or data about your existing users to do this.

Support all the characters users may need to enter, including numbers and symbols.

Use single or multiple fields depending on your user’s needs. Not everyone’s name fits the first-name, last-name format. Using multiple name fields mean there’s more risk that a person’s name will not fit the format you’ve chosen and that it is entered incorrectly.

A single name field can accommodate the broadest range of name types, but means you cannot reliably extract parts of a name.

Label single name fields:

For multiple name fields, use:

If users are from outside the UK, use the labels:

Make it clear whether you need someone’s common name, or their name as it’s written on official documents such as a passport or driving licence.

Only ask for middle names if your service requires them.

Make sure middle names are optional, as not everyone has them.

The label should not include (optional). Users will enter their middle names if they have them and skip the field if they do not.

Use the autocomplete attribute on the text input component when you’re asking for a user’s name. This lets browsers autofill the information on a user’s behalf if they’ve entered it previously.

If you are asking for a user’s full name in a single field, set the autocomplete attribute to name.

If you are asking users to enter their name in multiple fields, set the autocomplete attribute on both fields using:

If you are working in production you’ll need to do this to meet WCAG 2.2 success criterion 1.3.5 Identify input purpose.

You will not normally need to use the autocomplete attribute in prototypes, as users will not generally be using their own devices.

Sometimes, browsers will spellcheck the information a user enters into a text input. To make sure user’s names will not be spellchecked, set the spellcheck attribute to false as shown in this example.

Avoid asking users for their title.

It’s extra work for them and you’re asking them to potentially reveal their gender and marital status, which they may not want to do.

It’s also hard to predict the range of titles your users will have. If you have to ask for someone’s title, use an optional Text input component not a Select component.

Remember to correctly use people’s names in any resulting correspondence.

If your service stores personal information, you should allow users to update their details, including their name.

Allowing users to change their name helps your service respect their personal identity. It also means they can continue using your service without having to start over.

People change their name for many reasons. For example, because of a change in marital status, family situation or gender.

Avoid making it hard for users to change their name. As well as causing them distress, it may make them reluctant to use your service.

Error messages should be styled like this:

Make sure errors follow the guidance in the Error message component and have specific error messages for specific error states.

If you’ve used this pattern, get in touch to share your user research findings.

You can also read these articles to learn more about asking for users’ names:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: names
```

Example 2 (jsx):
```jsx
<div class="govuk-form-group">
  <label class="govuk-label" for="full-name">
    Full name
  </label>
  <input class="govuk-input" id="full-name" name="fullName" type="text" spellcheck="false" autocomplete="name">
</div>
```

Example 3 (html):
```html
<div class="govuk-form-group">
  <label class="govuk-label" for="full-name">
    Full name
  </label>
  <input class="govuk-input" id="full-name" name="fullName" type="text" spellcheck="false" autocomplete="name">
</div>
```

Example 4 (json):
```json
{% from "govuk/components/input/macro.njk" import govukInput %}

{{ govukInput({
  label: {
    text: "Full name"
  },
  id: "full-name",
  name: "fullName",
  autocomplete: "name",
  spellcheck: false
}) }}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/create-a-username/

**Contents:**
- Help users to Create a username
- When to use this pattern
- How it works
  - Custom usernames
  - Always let people make changes
- Help improve this pattern
- Need help?

Help users to create a unique and memorable username to sign into a service with.

Before using this pattern, you should consider whether you really need users to create accounts in your service in the first place.

Where possible, use email addresses for usernames because they are:

However, not everyone has or wants to use an email address. The number of users without access to email will differ from service to service.

You should do research to understand this group and have a plan for helping them to use your service.

You should only ask users to create their own custom usernames if your service contains user-generated content that requires attributing, for example, a blog with comments. Allowing custom usernames lets users hide their identity if they want to.

User-generated usernames are harder to create and easier to forget than email addresses.

Whatever approach to usernames you take, make sure you let people change their email address or username.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/create-accounts/

**Contents:**
- Help users to Create accounts
- When to use this pattern
- When not to use this pattern
- How it works
  - Use clear and consistent language
  - Create a simple user journey
  - Make the sign-up process clear
  - Avoid using security measures such as CAPTCHAs
  - Never use National Insurance numbers to verify a user’s identity
- Help improve this pattern

Provide user accounts if your users will need to regularly access or update their data in your service.

Do not create user accounts if you can provide a usable service without them.

This is because user accounts are:

If you want to let users check the status of a one-off transaction, give them a unique reference number they can use along with their name or email address.

Unique references are hard to remember so you should send them in an email or text message to the user.

If a user needs an account as part of your service:

For consistency with other GOV.UK services, use the phrase ‘Create an account’ instead of ‘Register’, ‘Sign up’ or something else.

Use labels like ‘Create a username’ and ‘Create a password’ rather than ‘Username’ and ‘Password’. This helps users to understand that they’re not being asked to enter an existing username or password.

Make it clear what you need users to do when they create an account.

Show a clear difference between creating an account and signing in. Presenting the options side by side is not enough because users might miss one of them or not understand the difference.

If a user fails to create an account they might not be able to use your service at all.

Make sure the account creation screen is solely about that task. Do not add any distracting content or links.

Make sure users do not need to enter the same information more than once when creating an account.

CAPTCHAs and similar tests require users to recognise words or pictures.

These are tests of cognitive function, which might be difficult for some users. Users can also struggle to recognise specific words or pictures due to differences in culture and locale.

See more about using CAPTCHAs and why they’re problematic in the Service Manual. WCAG lists some other security measures you can implement to prevent misuse and automated abuse in your service.

If you currently use National Insurance numbers to verify identity, find out how to protect your service against fraud.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/

**Contents:**
- There is a problem with the service pages
- When to use this pattern
- How it works
  - Showing contact information
  - Service has a specific page that includes numbers and opening times
  - Service has offline support but no specific page that includes numbers and opening times
  - A link to another service
- Research on this pattern
  - Next steps
- Help improve this pattern

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Tell the user there is something wrong with the service. These are also known as 500 and internal server error pages.

Use this page when there is an unexpected problem with the service. Use the same page for all unexpected problems.

Log all errors and fix them as quickly as possible.

Only display the page for a short time. If a problem cannot be fixed quickly, close the service and use a Service unavailable page.

These pages should have:

Contact information should either be:

Have clear and concise content and do not use:

Store previously entered information for a reasonable amount of time so users can resume a journey with re-populated information when the service becomes available again.

Contact information should either:

You might choose to link to a ‘contact information’ page, such as one shown in the ‘Contact a department or service team’ pattern.

The pattern was tested with 5 users. The user needs identified were to say:

We cannot meet the first need because we do not know what has happened.

To meet the other need:

More research is needed to find out:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: service has a specific page that includes numbers and opening times – there is a problem with the service pages
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Sorry, there is a problem with the service</h1>
        <p class="govuk-body">Try again later.</p>
        <p class="govuk-body">We saved your answers. They will be available for 30 days.</p>
        <p class="govuk-body">
          <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Sorry, there is a problem with the service</h1>
        <p class="govuk-body">Try again later.</p>
        <p class="govuk-body">We saved your answers. They will be available for 30 days.</p>
        <p class="govuk-body">
          <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 4 (jsx):
```jsx
{% set mainClasses = "govuk-main-wrapper--l" %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      <h1 class="govuk-heading-l">Sorry, there is a problem with the service</h1>
      <p class="govuk-body">Try again later.</p>
      <p class="govuk-body">We saved your answers. They will be available for 30 days.</p>
      <p class="govuk-body">
        <a class="govuk-link" href="#">Contact the Tax Credits Helpline</a> if you need to make changes to your claim or speak to someone about your tax credits.
      </p>
    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/start-using-a-service/

**Contents:**
- Help users to Start using a service
- When to use this pattern
- How it works
- Eligibility
- Choosing a format for a start point on GOV.UK
  - Mainstream start points
  - Creating a start point using Whitehall Publisher
- Help improve this pattern
- Need help?

GOV.UK services must start on a GOV.UK content page. This links your service to the rest of GOV.UK, and means that users can find it using search or through GOV.UK’s navigation.

Use this pattern to help you prototype a start point for your service, so you can test as much of the user journey as possible.

Public-facing UK government services need to start on a GOV.UK content page. The GDS content team creates these start points using GOV.UK publishing apps, separate from GOV.UK Frontend.

Service teams will need to agree content for this GOV.UK content page with the GDS content team. Read guidance on how to get your service on GOV.UK.

A service’s start point should:

You’ll also need to list any documents or information the user will need to help them complete the service (there’s no need to list information that a user is likely to know from memory – for example, their own date of birth).

You can list the documents or information at the start point, if it does not make the page too complicated. Or you can move these details to a separate ‘What you’ll need’ page, served within the service subdomain.

Avoid using the start point to provide complex eligibility information. Instead, ask questions inside the service to find out whether the user is eligible.

Read guidance on designing how GOV.UK content and transactions work together.

The options available depend on whether the start point will be published as ‘mainstream’ or ‘Whitehall’ content.

Mainstream content is content aimed at the general public – or at meeting business needs that are not sector-specific.

The content team at GDS is responsible for creating mainstream start points on GOV.UK, as with other mainstream content. They’ll work with you to make sure the journey from GOV.UK into the service works as well as possible. It’s a good idea to talk to your organisation’s content team during alpha – if necessary, they can put you in touch with the team at GDS.

For a mainstream start point, the options are:

Use a simple start page if users can start using the service without needing much context.

If the start point is linked to a wider process that needs more explanation, create an ‘Apply’ section within a multipart guide.

For example, for a user to prove their right to work in the UK, they need to understand which documents they’ll need and how to show them to an employer. This depends on their nationality, what kind of permission they have to work in the UK and types of documents they’ve been issued with. Some users have the option of getting a ‘share code’ by entering their documents online. There are some specific schemes which use different documents.

It’s important that users have this context, so it makes sense to embed the start point within the multipart guide – rather than creating the start point as a separate start page, allowing users to miss the context and potentially do the wrong thing.

Read a blog post about how DWP’s digital team found that providing a start page within a multipart guide for Carer’s Allowance improved the journey for users.

For non-mainstream services, publishers in departments with access to the ‘Whitehall’ app can create a simple start page using the ‘detailed guide’ format.

Use this Markdown to create a button within a detailed guide:

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (json):
```json
{button start}[Button text goes here](https://servicename.service.gov.uk/first-page-within-service){/button}
```

Example 2 (json):
```json
{button start}[Button text goes here](https://servicename.service.gov.uk/first-page-within-service){/button}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/complete-multiple-tasks/

**Contents:**
- Help users to Complete multiple tasks
- When to use this pattern
- How it works
  - Show related actions as a task
  - Show the status of the tasks
    - Tasks that are in progress
    - Tasks that cannot yet be started
    - Tasks containing an error
    - Status text
    - Additional statuses

Help users understand:

Complete multiple tasks pages use a Task list component for each group of tasks on the page.

Only use a complete multiple tasks page for longer transactions involving multiple tasks that users may need to complete over a number of sessions.

Try to simplify the transaction before you use a complete multiple tasks page. If you’re able to reduce the number of tasks or steps involved, you might not need one.

You should show a complete multiple tasks page:

If you use a complete multiple tasks page in your service, you’ll need to:

If there are lots of tasks to complete, you might also need to group them further into steps.

Summarise a set of related activities and questions into a task, for example, ‘Provide financial evidence’ and ‘Give medical information’. This will help users understand and plan what they need to do.

Where possible, task names should:

Make it clear to users which tasks they’ve completed and which still need their attention, by labelling them using statuses.

Statuses should be helpful to users. The more you add, the harder it is for users to remember them. Start with the smallest number of different statuses you think might work, for example ‘Completed’ and ‘Incomplete’, then add more if your user research shows there’s a need for them.

Once the user has completed the task, the status should show as ‘Completed’ and be black text with no background colour. This will draw more attention to tasks that require action.

You may find you need additional statuses if your user research shows that users want to be able to distinguish between the tasks they haven’t started at all, and those they’ve started but not completed.

In this instance, instead of ‘Incomplete’, you may want to use ‘Not yet started’ to show which tasks they are yet to start. You should then use ‘In progress’ for tasks they have started but are yet to complete.

‘Not yet started’ uses a blue background, and ‘In progress’ uses a light blue background.

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

If the user cannot start the task yet, for example because another task must be completed first, use the ‘Cannot start yet’ status. This should be grey text with no background colour, and the ‘task row’ should not be linked.

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

You should avoid tasks having an error status by using the Error summary component and Error message component displayed at the point that the error is made, so that the user can fix it straight away.

If it is unavoidable that a task may end up saved but containing an error, use the status text ‘There is a problem’ and a red background.

Do not use the red background colour for any status text except errors.

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

Although we recommend using consistent wording across task lists, you can change it if research shows that different text is more suitable to your service or users.

If you are creating your own statuses, use adjectives rather than verbs. Use sentence case, and keep it short, so that it can be easily read and understood.

If your user research shows that there is a need for additional status tags, you can use other colours to help distinguish between them.

Use options to customise the appearance, content and behaviour of a component when using a macro, for example, changing the text.

Some options are required for the macro to work; these are marked as “Required” in the option description. Deprecated options are marked as “Deprecated”.

If you’re using Nunjucks macros in production with “html” options, or ones ending with “html”, you must sanitise the HTML to protect against cross-site scripting exploits.

If your transaction involves lots of tasks, make it manageable by splitting it up into steps that represent stages in the process.

For example, you could group all tasks which help users find out if your service is right for them in a step called ‘Check before you start’.

Where possible, allow users to complete tasks in any order. This will help them plan their time and complete sections as and when they can.

Sometimes, it’s better to let the user decide when a task is completed.

This can be helpful when a task involves:

Do this by asking a radio question at the end of the task – either as the last question (if the task is a single page) or on the Check answers page (if the task involves more than one page).

Ask ‘Have you completed this section?’ with the radio options ‘Yes, I’ve completed this section’ or ‘No, I’ll come back later’.

If the user selects ‘No, I’ll come back to it later,’ mark the task as ‘Incomplete’ or ‘In progress’.

If the user selects ‘Yes, I’ve completed this section,’ mark the task as ‘Completed’.

Always allow users to go back into a task to change their answer.

If the user does not select an option, show an Error message component to say: ‘Select whether you’ve completed this section’.

This pattern was previously named ‘Task list’ and was developed by a team at the Government Digital Service (GDS).

It was then iterated by a cross-government collaboration and published as a new Task list component with updated guidance and research.

See the research on the Task list component for details of research done, and known issues and gaps.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: task list
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Service name</h1>
        <h2 class="govuk-heading-m">Check before you start</h2>
        <ul class="govuk-task-list">
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="before-you-start-1-status">
                Check eligibility
              </a>
            </div>
            <div class="govuk-task-list__status" id="before-you-start-1-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="before-you-start-2-status">
                Read declaration
              </a>
            </div>
            <div class="govuk-task-list__status" id="before-you-start-2-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
        </ul>
        <h2 class="govuk-heading-m govuk-!-margin-top-5">Prepare application</h2>
        <ul class="govuk-task-list">
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-1-status">
                Company information
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-1-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-2-status">
                Your contact details
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-2-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-3-status">
                List convictions
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-3-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-4-status">
                Provide financial evidence
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-4-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-5-status">
                Give medical information
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-5-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
        </ul>
        <div class="govuk-button-group">
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Apply
          </button>
        </div>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Service name</h1>
        <h2 class="govuk-heading-m">Check before you start</h2>
        <ul class="govuk-task-list">
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="before-you-start-1-status">
                Check eligibility
              </a>
            </div>
            <div class="govuk-task-list__status" id="before-you-start-1-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="before-you-start-2-status">
                Read declaration
              </a>
            </div>
            <div class="govuk-task-list__status" id="before-you-start-2-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
        </ul>
        <h2 class="govuk-heading-m govuk-!-margin-top-5">Prepare application</h2>
        <ul class="govuk-task-list">
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-1-status">
                Company information
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-1-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-2-status">
                Your contact details
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-2-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-3-status">
                List convictions
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-3-status">
              Completed
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-4-status">
                Provide financial evidence
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-4-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
          <li class="govuk-task-list__item govuk-task-list__item--with-link">
            <div class="govuk-task-list__name-and-hint">
              <a class="govuk-link govuk-task-list__link" href="#" aria-describedby="prepare-application-5-status">
                Give medical information
              </a>
            </div>
            <div class="govuk-task-list__status" id="prepare-application-5-status">
              <strong class="govuk-tag govuk-tag--blue">
                Incomplete
              </strong>
            </div>
          </li>
        </ul>
        <div class="govuk-button-group">
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Apply
          </button>
        </div>
      </div>
    </div>
  </main>
</div>
```

Example 4 (json):
```json
{% from "govuk/components/task-list/macro.njk" import govukTaskList %}
{% from "govuk/components/button/macro.njk" import govukButton %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      <h1 class="govuk-heading-l">Service name</h1>

      <h2 class="govuk-heading-m">Check before you start</h2>

      {{ govukTaskList({
        idPrefix: "before-you-start",
        items: [
          {
            title: {
              text: "Check eligibility"
            },
            href: "#",
            status: {
              text: "Completed"
            }
          },
          {
            title: {
              text: "Read declaration"
            },
            href: "#",
            status: {
              tag: {
                text: "Incomplete",
                classes: "govuk-tag--blue"
              }
            }
          }
        ]
      }) }}

      <h2 class="govuk-heading-m govuk-!-margin-top-5">Prepare application</h2>

      {{ govukTaskList({
        idPrefix: "prepare-application",
        items: [
          {
            title: {
              text: "Company information"
            },
            href: "#",
            status: {
              text: "Completed"
            }
          },
          {
            title: {
              text: "Your contact details"
            },
            href: "#",
            status: {
              tag: {
                text: "Incomplete",
                classes: "govuk-tag--blue"
              }
            }
          },
          {
            title: {
              text: "List convictions"
            },
            href: "#",
            status: {
              text: "Completed"
            }
          },
          {
            title: {
              text: "Provide financial evidence"
            },
            href: "#",
            status: {
              tag: {
                text: "Incomplete",
                classes: "govuk-tag--blue"
              }
            }
          },
          {
            title: {
              text: "Give medical information"
            },
            href: "#",
            status: {
              tag: {
                text: "Incomplete",
                classes: "govuk-tag--blue"
              }
            }
          }
        ]
      }) }}

      <div class="govuk-button-group">
        {{ govukButton({
          text: "Apply"
        }) }}
      </div>

    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/confirmation-pages/

**Contents:**
- Confirmation pages
- When to use this pattern
- How it works
  - Help users who bookmark the page
- Research on this pattern
  - Known gaps
- Help improve this pattern
- Need help?

Use this pattern to let users know they’ve completed a transaction.

Include a link to the GOV.UK feedback page to allow users to tell you what they think of your transaction.

You should use a confirmation page at the end of a transaction.

Confirmation pages reassure users that they have completed a transaction and helps them understand what to expect next.

Your confirmation page must include:

If you choose to add links, buttons or other interactive elements in the green confirmation panel, they will not be accessible. You’ll need to make changes to the panel or focus state style to make them accessible and meet a minimum contrast ratio of 3:1.

Some users will bookmark the confirmation page as a form of receipt. You should allow them to return to the page, whenever possible.

If you cannot, make sure your service responds in a helpful way when users return using a bookmarked link. For example, if people use your service to make an application you could provide links to information on:

Read a blog post about users who bookmark confirmation pages.

Research is needed on the best way to confirm transactions that are part of a wider user task. For example, where you might need to emphasise next steps more than completion of that particular transaction.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: confirmation pages
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <div class="govuk-panel govuk-panel--confirmation">
          <h1 class="govuk-panel__title">
            Application complete
          </h1>
          <div class="govuk-panel__body">
            Your reference number<br><strong>HDJ2123F</strong>
          </div>
        </div>
        <p class="govuk-body">We have sent you a confirmation email.</p>
        <h2 class="govuk-heading-m">What happens next</h2>
        <p class="govuk-body">
          We’ve sent your application to Hackney Electoral Register Office.
        </p>
        <p class="govuk-body">
          They will contact you either to confirm your registration, or to ask for more information.
        </p>
        <p class="govuk-body">
          <a href="#" class="govuk-link">What did you think of this service?</a> (takes 30 seconds)
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <main class="govuk-main-wrapper govuk-main-wrapper--l" id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <div class="govuk-panel govuk-panel--confirmation">
          <h1 class="govuk-panel__title">
            Application complete
          </h1>
          <div class="govuk-panel__body">
            Your reference number<br><strong>HDJ2123F</strong>
          </div>
        </div>
        <p class="govuk-body">We have sent you a confirmation email.</p>
        <h2 class="govuk-heading-m">What happens next</h2>
        <p class="govuk-body">
          We’ve sent your application to Hackney Electoral Register Office.
        </p>
        <p class="govuk-body">
          They will contact you either to confirm your registration, or to ask for more information.
        </p>
        <p class="govuk-body">
          <a href="#" class="govuk-link">What did you think of this service?</a> (takes 30 seconds)
        </p>
      </div>
    </div>
  </main>
</div>
```

Example 4 (json):
```json
{% set mainClasses = "govuk-main-wrapper--l" %}

{% from "govuk/components/panel/macro.njk" import govukPanel %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds">
      {{ govukPanel({
        titleText: "Application complete",
        html: "Your reference number<br><strong>HDJ2123F</strong>"
      }) }}

      <p class="govuk-body">We have sent you a confirmation email.</p>

      <h2 class="govuk-heading-m">What happens next</h2>

      <p class="govuk-body">
        We’ve sent your application to Hackney Electoral Register Office.
      </p>
      <p class="govuk-body">
        They will contact you either to confirm your registration, or to ask for more information.
      </p>

      <p class="govuk-body">
        <a href="#" class="govuk-link">What did you think of this service?</a> (takes 30 seconds)
      </p>
    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/check-answers/

**Contents:**
- Help users to Check answers
- When to use this pattern
- How it works
  - Choose the right layout for the page
  - Make the page easy to understand
  - Let users go back and change their answers
- Research on this pattern
- Help improve this pattern
- Need help?

Let users check their answers before submitting information to a service.

Show a single check answers page immediately before the confirmation screen for small to medium-sized transactions.

When designing a very large transaction with multiple sections, it may help to include a check answers pages at the end of each section.

This can be valuable for services where different users might be completing each section. You should test this approach with your users to find out if it’s helpful.

Use the Summary card component when users need to check multiple things of the same type. For example to review a series of interview appointments or application choices.

Check answers pages help to:

Many services ask users for short answers, which are suitable for a layout that takes up two-thirds of the screen on desktop devices. For example, the ‘Check your answers before submitting your application’ page included in this guidance.

Using a two-thirds layout stops lines of text getting so long that the page becomes difficult to read. To learn more about line length, see ‘Layout’. It also means the action links are closer to the other content on the page. Users with screen magnifiers are less likely to miss them.

However, if your service asks users for longer or more detailed answers, a full width layout may be more suitable.

Use the page title to tell the user what they need to do – otherwise, they might miss the ‘submit’ button at the end of the page.

On the page, you should also:

You should provide a ‘Change’ link next to each section on your check answers page so that users can add or change the information. ‘Change’ links contain hidden text to make them accessible to screen reader users. Update the hidden text to describe what each ‘change’ link is for.

If a user decides to go back to a previous answer, make sure information they’ve already entered is pre-populated.

The answers pages should look the same way they did when the user last used them.

When they’ve finished, the ‘Continue’ button should return them to the check answers page. They should not need to go through the rest of the transaction again.

If a user changes their response in a way that means you need to ask them more questions, do this before returning them to the check answers page.

If you have questions that are optional, let users know that they’ve skipped it without giving an answer by showing their response as ‘Not provided’.

Read a blog about how the Carer’s Allowance Service used check answers to improve its users’ experience.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: check answers
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <a href="#" class="govuk-back-link">Back</a>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds-from-desktop">
        <h1 class="govuk-heading-l">Check your answers before sending your application</h1>
        <h2 class="govuk-heading-m">Personal details</h2>
        <dl class="govuk-summary-list govuk-!-margin-bottom-9">
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Name
            </dt>
            <dd class="govuk-summary-list__value">
              Sarah Philips
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> name</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Date of birth
            </dt>
            <dd class="govuk-summary-list__value">
              5 January 1978
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> date of birth</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Customer reference
            </dt>
            <dd class="govuk-summary-list__value">
              Not provided
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> customer reference</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Address
            </dt>
            <dd class="govuk-summary-list__value">
              72 Guild Street<br>London<br>SE23 6FH
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> address</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Contact details
            </dt>
            <dd class="govuk-summary-list__value">
              <p class="govuk-body">07700 900457</p>
              <p class="govuk-body">sarah.phillips@example.com</p>
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> contact details</span></a>
            </dd>
          </div>
        </dl>
        <h2 class="govuk-heading-m">Application details</h2>
        <dl class="govuk-summary-list govuk-!-margin-bottom-9">
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Previous application number
            </dt>
            <dd class="govuk-summary-list__value">
              502135326
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> previous application number</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Licence type
            </dt>
            <dd class="govuk-summary-list__value">
              For personal use
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> licence type</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Home address
            </dt>
            <dd class="govuk-summary-list__value">
              72 Guild Street<br>London<br>SE23 6FH
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> home address</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Licence period
            </dt>
            <dd class="govuk-summary-list__value">
              Valid for 6 months
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> licence period</span></a>
            </dd>
          </div>
        </dl>
        <h2 class="govuk-heading-m">Now send your application</h2>
        <p class="govuk-body">By submitting this application you are confirming that, to the best of your knowledge, the details you are providing are correct.</p>
        <form action="/form-handler" method="post" novalidate>
          <input type="hidden" name="answers-checked" value="true">
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Accept and send
          </button>
        </form>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <a href="#" class="govuk-back-link">Back</a>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds-from-desktop">
        <h1 class="govuk-heading-l">Check your answers before sending your application</h1>
        <h2 class="govuk-heading-m">Personal details</h2>
        <dl class="govuk-summary-list govuk-!-margin-bottom-9">
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Name
            </dt>
            <dd class="govuk-summary-list__value">
              Sarah Philips
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> name</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Date of birth
            </dt>
            <dd class="govuk-summary-list__value">
              5 January 1978
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> date of birth</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Customer reference
            </dt>
            <dd class="govuk-summary-list__value">
              Not provided
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> customer reference</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Address
            </dt>
            <dd class="govuk-summary-list__value">
              72 Guild Street<br>London<br>SE23 6FH
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> address</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Contact details
            </dt>
            <dd class="govuk-summary-list__value">
              <p class="govuk-body">07700 900457</p>
              <p class="govuk-body">sarah.phillips@example.com</p>
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> contact details</span></a>
            </dd>
          </div>
        </dl>
        <h2 class="govuk-heading-m">Application details</h2>
        <dl class="govuk-summary-list govuk-!-margin-bottom-9">
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Previous application number
            </dt>
            <dd class="govuk-summary-list__value">
              502135326
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> previous application number</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Licence type
            </dt>
            <dd class="govuk-summary-list__value">
              For personal use
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> licence type</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Home address
            </dt>
            <dd class="govuk-summary-list__value">
              72 Guild Street<br>London<br>SE23 6FH
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> home address</span></a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">
              Licence period
            </dt>
            <dd class="govuk-summary-list__value">
              Valid for 6 months
            </dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> licence period</span></a>
            </dd>
          </div>
        </dl>
        <h2 class="govuk-heading-m">Now send your application</h2>
        <p class="govuk-body">By submitting this application you are confirming that, to the best of your knowledge, the details you are providing are correct.</p>
        <form action="/form-handler" method="post" novalidate>
          <input type="hidden" name="answers-checked" value="true">
          <button type="submit" class="govuk-button" data-module="govuk-button">
            Accept and send
          </button>
        </form>
      </div>
    </div>
  </main>
</div>
```

Example 4 (json):
```json
{% from "govuk/components/back-link/macro.njk" import govukBackLink %}
{% from "govuk/components/summary-list/macro.njk" import govukSummaryList %}
{% from "govuk/components/button/macro.njk" import govukButton %}

{% block beforeContent %}
  {{ govukBackLink({
    text: "Back",
    href: "#"
  }) }}
{% endblock %}

{% block content %}
  <div class="govuk-grid-row">
    <div class="govuk-grid-column-two-thirds-from-desktop">

      <h1 class="govuk-heading-l">Check your answers before sending your application</h1>

      <h2 class="govuk-heading-m">Personal details</h2>

      {{ govukSummaryList({
        classes: "govuk-!-margin-bottom-9",
        rows: [
          {
            key: {
              text: "Name"
            },
            value: {
              text: "Sarah Philips"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "name"
                }
              ]
            }
          },
          {
            key: {
              text: "Date of birth"
            },
            value: {
              text: "5 January 1978"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "date of birth"
                }
              ]
            }
          },
          {
            key: {
              text: "Customer reference"
            },
            value: {
              text: "Not provided"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "customer reference"
                }
              ]
            }
          },
          {
            key: {
              text: "Address"
            },
            value: {
              html: "72 Guild Street<br>London<br>SE23 6FH"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "address"
                }
              ]
            }
          },
          {
            key: {
              text: "Contact details"
            },
            value: {
              html: '<p class="govuk-body">07700 900457</p><p class="govuk-body">sarah.phillips@example.com</p>'
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "contact details"
                }
              ]
            }
          }
        ]
      }) }}

      <h2 class="govuk-heading-m">Application details</h2>

      {{ govukSummaryList({
        classes: "govuk-!-margin-bottom-9",
        rows: [
          {
            key: {
              text: "Previous application number"
            },
            value: {
              text: "502135326"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "previous application number"
                }
              ]
            }
          },
          {
            key: {
              text: "Licence type"
            },
            value: {
              text: "For personal use"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "licence type"
                }
              ]
            }
          },
          {
            key: {
              text: "Home address"
            },
            value: {
              html: "72 Guild Street<br>London<br>SE23 6FH"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "home address"
                }
              ]
            }
          },
          {
            key: {
              text: "Licence period"
            },
            value: {
              text: "Valid for 6 months"
            },
            actions: {
              items: [
                {
                  href: "#",
                  text: "Change",
                  visuallyHiddenText: "licence period"
                }
              ]
            }
          }
        ]
      }) }}

      <h2 class="govuk-heading-m">Now send your application</h2>

      <p class="govuk-body">By submitting this application you are confirming that, to the best of your knowledge, the details you are providing are correct.</p>

      <form action="/form-handler" method="post" novalidate>

        <input type="hidden" name="answers-checked" value="true">

        {{ govukButton({
          text: "Accept and send"
        }) }}

      </form>

    </div>
  </div>
{% endblock %}
```

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/validation/

**Contents:**
- Help users to Recover from validation errors
- When to use this pattern
- When not to use this pattern
- How it works
  - How to tell the user about validation errors
  - When to tell the user about validation errors
- Client side and server side validation
- Turn off HTML5 validation
- Research on this pattern
- Help improve this pattern

Check the information the user gives you to make sure it’s valid. If there’s a validation error, tell the user what’s gone wrong and how to fix it. Turn off HTML5 validation.

Use validation to identify when the user tried to provide information that you’re not able to use. Then show the user an error message that helps them to fix the problem.

But minimise your chances of needing to show an error message in the first place by:

Do not use validation to check whether the user is eligible to use the service or has permission to do something. Instead, take them to a page which tells them they’re not eligible and gives them useful information about what to do next.

There are separate patterns for:

Validation should refuse to accept:

For example, if you’re asking for someone’s date of birth you should not accept ‘13’ in the month field.

Use validation to ignore unwanted characters, unless it would make the information too unclear for you to use. For example, any spaces, invisible characters or punctuation, like hyphens, brackets, dashes and full stops.

If these characters caused a validation error, it would be difficult for the user to see and fix – especially if added by accident.

You should ignore unwanted characters entered:

If the user’s answers fail validation:

Read guidance on writing good error messages.

Keeping information that failed validation helps users to:

Do not validate when the user moves away from a field. Wait until they try to move to the next part of the service - usually by clicking the ‘continue’ or ‘submit’ button at the bottom of the page.

Generally speaking, avoid validating the information in a field before the user has finished entering it. This sort of validation can cause problems - especially for users who type more slowly.

Only add this sort of validation if your user research shows that, on balance, it solves more problems for users than it causes. For example, the Character count component shows users an error message when they go over the character limit. Because it’s important that users do not spend time and effort writing out a response that turns out to be too long.

If you do use this sort of validation, make sure you validate in a way that’s accessible.

There are 2 ways to carry out validation:

You’ll always need to carry out server side validation, even if you use client side validation. This is because there’s no guarantee that client side validation will work in all circumstances. For example, the user can bypass client side validation, or JavaScript can fail to load.

Only add client side validation if you find a user need for it. For example, because research shows it helps the user if you validate the information they’re providing as they type.

Before you add client side validation, consider that:

HTML5 validation is a type of client side validation built into browsers. Do not use it because:

To turn off HTML5 validation, add ‘novalidate’ to your form tags.

Do not add ‘required’ to your input fields.

This approach to validation has been used on a number of services over an extended period of time. For example, Renew or replace your adult passport.

But we’d like to expand the guidance, and we’re especially interested in hearing from teams whose research has identified a need to use client side validation.

We’d also like to know about any research into whether not adding ‘required‘ to form fields causes problems for screen reader users.

If you spot a problem with this guidance you can propose a change on GitHub.

If you’re not sure how to do this, read guidance on how to propose changes in GitHub.

If you’ve got a question about the GOV.UK Design System, contact the team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/confirm-an-email-address/

**Contents:**
- Help users to Confirm an email address
- When to use this pattern
- How it works
  - Set expiry conditions
  - Let users resend the email
  - Blocking or non-blocking loops
  - Designing the ‘activate your account’ page
- Help improve this pattern
- Need help?

This guidance is for government teams that build online services. To find information and services for the public, go to GOV.UK.

Check that a user has access to a specific email account using an email confirmation loop.

Only use email confirmation loops if:

Remember that confirmed emails do not prove a person’s identity, just that they have access to that email address at the time they confirmed.

Email confirmation loops can be disruptive because they force users to switch from your service to their email account and back again.

Common problems with email confirmation include:

You must design your service to reduce these issues for users.

If you use email confirmation loops you must consider:

Most email confirmation loops will send the user a link and ask them to click it to return to the service. Another approach is to send the user a security code, similar to the Confirm a phone number pattern, and ask the user to enter it.

You must set an expiry date on the email you send so that the link cannot be used after a certain period of time.

You should also set the link to expire when:

If a user attempts to use an expired link or a link that’s already been used then you should explain that it’s expired, and why.

You should let users resend the email confirmation link in case they entered the wrong email address previously or the email did not arrive.

There are 2 versions of the email confirmation loop: blocking and non-blocking.

In a blocking loop, the user cannot use the service until they’ve confirmed their email address.

In the non-blocking version, they can continue to use the service, but will be reminded regularly that they need to confirm their email. Some functionality may not be available until they’ve done this.

Blocking loops have a simpler flow, but if a user cannot complete the loop then they’re unable to use the service at all. It’s important that you send the emails instantly if you use blocking loops.

Non-blocking loops need more careful design because you cannot guarantee that all users will confirm their email. This could stop people from accessing your service.

You can also use a combination of both, by starting users on a non-blocking loop initially and then change to a blocking loop.

This page should explain what the user needs to do to activate their account.

You should show this page immediately after the user provides their email address or if they try to sign in before confirming their email.

For blocking loops this should be the only page the user sees if they try to sign in before activating their account.

For non-blocking loops, if a user signs in before activating their account then you should:

When a user clicks on the link in the activation email, send them to a page that confirms they’ve activated their account. You may or may not require them to sign in at this stage, depending on where in the flow the ‘activate your account’ screen appears.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

---

## Cookies on GOV.UK Design System

**URL:** https://design-system.service.gov.uk/patterns/cookies-page/

**Contents:**
- Cookies page
- When to use this pattern
- How it works
- Preparing your cookies page
- Auditing and categorising your cookies
- Writing your cookies page
- Which cookies you need consent for
- Publishing your cookies page
- Letting users accept or reject cookies on the cookies page
- If you depend on JavaScript to ask users to accept or reject cookies

Tell users about the cookies you’re setting on their device and let them accept or reject different types of non-essential cookies.

Use a cookies page to tell the user about any cookies your service uses - or any other technologies that work in a similar way and store information on the user’s device. For example, HTML5 local storage or service workers.

A cookies page helps you to be transparent about the cookies you’re using. The Service Manual has guidance on how and when to use cookies.

You must publish a cookies page by the time your service goes into public beta. The cookies page must be unique to your service: do not link to the cookie policy for the main GOV.UK website.

Follow the steps below to create a cookie policy.

List all the cookies you’re using in the service. Divide the list into:

You should also identify if each cookie is set on the server or client.

The result of your audit will guide your cookie policy and how the service should use a cookies page and cookie banner.

The Cookie banner component shows several options for using a cookie banner for services that:

Work with your organisation’s privacy expert to write the cookies page.

The cookie policy must be written in plain English and it must explain:

List the cookies individually on the cookies page, under the relevant category. For each cookie, give:

You can see an example on the GOV.UK Notify cookies page.

Do not bury your cookie policy in a ‘terms and conditions’ page.

Have an agreed process for updating the cookie policy when you add or remove a cookie. Make sure the relevant people on your team know what the process is.

You do not need the user’s consent to set essential or ‘strictly necessary’ cookies. A cookie is ‘strictly necessary’ if the service will not work without it.

The Information Commissioner’s Office (ICO) has guidance on what types of cookie are likely to be considered ‘strictly necessary’. For example, load balancing cookies are likely to be strictly necessary - but cookies that collect analytics data are not.

You must get the user’s consent before you set any cookies that are not strictly necessary.

You can get the user’s consent:

Link to the cookies page from the Footer component and from the Cookie banner component.

Use a Radios component and a Button component to let users accept or reject non-essential cookies.

Load the page with the radios set to ‘no’ on the user’s first visit. If they’ve previously used the service and set their preferences, load the page with those preferences selected.

When the user sets or changes their cookie preferences, use a green Notification banner component to confirm that the service has updated the user’s cookie settings. This is so they can get back to the page they were looking at.

If you depend on JavaScript to ask about cookie preferences and the user’s device is not running JavaScript, show them a different version of the cookies page.

Replace the radios with a section of text explaining what the user needs to do in order to change their cookie settings.

Update your cookies page when you change the cookies you’re using. Check with your organisation’s privacy expert:

It’s likely you’ll need to ask for new consent if:

Do not set any new non-essential cookies until the user has given their consent again.

To help make sure that this page is useful, relevant and up to date, you can:

If you’ve got a question about the GOV.UK Design System, contact the team.

**Examples:**

Example 1 (unknown):
```unknown
Open this example in a new tab: full page – cookies page
```

Example 2 (jsx):
```jsx
<div class="govuk-width-container">
  <div class="govuk-phase-banner">
    <p class="govuk-phase-banner__content">
      <strong class="govuk-tag govuk-phase-banner__content__tag">
        Prototype
      </strong>
      <span class="govuk-phase-banner__text">
        This isn't a real service – it is an example.
      </span>
    </p>
  </div>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Cookies</h1>
        <p class="govuk-body">Cookies are small files saved on your phone, tablet or computer when you visit a website.</p>
        <p class="govuk-body">We use cookies to make this site work and collect information about how you use our service.</p>
        <h2 class="govuk-heading-m">Essential cookies</h2>
        <p class="govuk-body">Essential cookies keep your information secure while you use this service. We do not need to ask permission to use them.</p>
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--s">Essential cookies we use</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Name</th>
              <th scope="col" class="govuk-table__header">Purpose</th>
              <th scope="col" class="govuk-table__header">Expires</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">session_cookie</td>
              <td class="govuk-table__cell">Used to keep you signed in</td>
              <td class="govuk-table__cell">20 hours</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">cookie_policy</td>
              <td class="govuk-table__cell">Saves your cookie consent settings</td>
              <td class="govuk-table__cell">1 year</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</div>
```

Example 3 (html):
```html
<div class="govuk-width-container">
  <div class="govuk-phase-banner">
    <p class="govuk-phase-banner__content">
      <strong class="govuk-tag govuk-phase-banner__content__tag">
        Prototype
      </strong>
      <span class="govuk-phase-banner__text">
        This isn't a real service – it is an example.
      </span>
    </p>
  </div>
  <main class="govuk-main-wrapper " id="main-content" role="main">
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Cookies</h1>
        <p class="govuk-body">Cookies are small files saved on your phone, tablet or computer when you visit a website.</p>
        <p class="govuk-body">We use cookies to make this site work and collect information about how you use our service.</p>
        <h2 class="govuk-heading-m">Essential cookies</h2>
        <p class="govuk-body">Essential cookies keep your information secure while you use this service. We do not need to ask permission to use them.</p>
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--s">Essential cookies we use</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Name</th>
              <th scope="col" class="govuk-table__header">Purpose</th>
              <th scope="col" class="govuk-table__header">Expires</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">session_cookie</td>
              <td class="govuk-table__cell">Used to keep you signed in</td>
              <td class="govuk-table__cell">20 hours</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">cookie_policy</td>
              <td class="govuk-table__cell">Saves your cookie consent settings</td>
              <td class="govuk-table__cell">1 year</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</div>
```

Example 4 (json):
```json
{% from "govuk/components/phase-banner/macro.njk" import govukPhaseBanner %}
{% from "govuk/components/table/macro.njk" import govukTable %}

{% block beforeContent %}
  {{ govukPhaseBanner({
    tag: {
      text: "Prototype"
    },
    html: "This isn't a real service – it is an example."
  }) }}
{% endblock %}

{% block content %}
<div class="govuk-grid-row">
  <div class="govuk-grid-column-two-thirds">
    <h1 class="govuk-heading-l">Cookies</h1>
    <p class="govuk-body">Cookies are small files saved on your phone, tablet or computer when you visit a website.</p>
    <p class="govuk-body">We use cookies to make this site work and collect information about how you use our service.</p>
    <h2 class="govuk-heading-m">Essential cookies</h2>
    <p class="govuk-body">Essential cookies keep your information secure while you use this service. We do not need to ask permission to use them.</p>
    {{ govukTable({
      caption: "Essential cookies we use",
      captionClasses: "govuk-table__caption--s",
      firstCellIsHeader: false,
      head: [
        {
          text: "Name"
        },
        {
          text: "Purpose"
        },
        {
          text: "Expires"
        }
      ],
      rows: [
        [
          {
            text: "session_cookie"
          },
          {
            text: "Used to keep you signed in"
          },
          {
            text: "20 hours"
          }
        ],
        [
          {
            text: "cookie_policy"
          },
          {
            text: "Saves your cookie consent settings"
          },
          {
            text: "1 year"
          }
        ]
      ]
    }) }}
  </div>
</div>
{% endblock %}
```

---
