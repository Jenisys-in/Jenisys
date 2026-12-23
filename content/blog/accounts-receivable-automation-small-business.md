---
title: Accounts receivable automation for a small business: what to automate first
seoTitle: Accounts Receivable Automation for Small Business
description: What accounts receivable automation covers, which steps to automate first, what Xero and QuickBooks already do, and when a custom workflow pays off.
date: 2026-12-02
category: Costs and buying decisions
cover: Late invoices
cluster: costs
targetKeyword: accounts receivable automation
---
Accounts receivable automation means software sends your invoices, reminds customers who are late, matches payments to invoices and tells you only about the exceptions. Start with overdue reminders, because your accounting tool may already do that for you. Then automate invoice creation and payment matching. Build custom only for the steps your accounting tool cannot do, such as chasing by customer rules or syncing several systems.

## What does accounts receivable automation actually cover?

Accounts receivable is the money customers owe you. The work around it is the same in most small businesses: create the invoice, send it, watch the due date, chase late payers, record the payment against the right invoice and report who owes what.

Automation takes the repeatable parts of that list off a person. A good setup does not remove people from the process. It makes sure a person only looks at invoices that need a decision, such as a disputed amount or a customer who has gone quiet.

## Which steps should you automate first?

Go in this order. Each step is cheaper and lower risk than the one after it.

| Step | What it does | Where to do it |
|---|---|---|
| 1. Overdue reminders | Emails the customer before and after the due date | Usually inside your accounting tool |
| 2. Invoice creation | Builds the invoice from a won deal, a finished job or a usage record | Your accounting tool, or a workflow tool |
| 3. Payment matching | Marks the invoice paid when the money arrives | Your accounting tool and payment provider |
| 4. Customer rules | Different follow-up for different customers or amounts | A workflow or a small custom service |
| 5. Reporting | One view of who owes what and how late | A dashboard on top of your data |

Reminders come first because they are the step where a late invoice turns into a late payment. A reminder that goes out on day one of lateness does not depend on anyone remembering.

## What do Xero and QuickBooks already automate?

Check this before you pay for anything. Both tools send invoice reminders on their own.

- **Xero.** Reminders can be switched on under Sales, then Invoices. You can add up to five reminders, including one before the due date, and they apply to invoices marked as sent to customers who have an email address on file ([Xero help: set up invoice reminders](https://central.xero.com/0/article/Set-up-invoice-reminders)).
- **QuickBooks Online.** Reminders are set under Account and settings, in the Sales tab. You choose when the first one goes out relative to the due date, and you can add a second and third. Intuit's help article says reminders can be scheduled up to 90 days before or after the due date, and they go only to invoices that were emailed and are still unpaid ([QuickBooks help: send invoice reminders automatically or manually](https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/send-invoice-reminders-automatically-manually/L84cQjpxo_US_en_US)).

If your business is simple, switching these on may be all you need. Doing that takes an afternoon and costs nothing extra.

## When is a custom workflow worth building?

Built-in reminders treat every customer the same way. A custom workflow earns its cost when your rules do not fit that. Three common cases:

1. **Different rules for different customers.** A large account gets a call from you on day five. A small one gets two emails. A customer on a payment plan gets neither.
2. **More than one system.** Invoices live in your accounting tool, deals in your CRM and payments in a separate provider. Someone copies data between them every month.
3. **Usage-based or complicated billing.** The amount on the invoice depends on a calculation, not a fixed price.

Workflow tools can connect these systems without a full software build. For example, n8n has a Xero node that creates, updates and gets contacts and invoices, and it can call the rest of the Xero API through its HTTP Request node ([n8n docs: Xero node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero)). If you are choosing between workflow tools, our comparison of [n8n, Zapier and Make](/blog/n8n-vs-zapier-vs-make) explains how each one charges.

## What does it look like on a real project?

One of our clients was a US SaaS company with around 1,200 paying accounts. Billing ran across Stripe, an internal database and a shared spreadsheet, and the finance team spent about two full days each month closing the books. We built a billing layer between the product and Stripe that includes a dunning workflow: emails on day 1, 3, 7 and 14 after a failed payment, and an automatic pause after the final attempt.

Monthly close went from two days to about four hours, and billing support tickets fell from around 15 a month to 2 to 3. Full details are in the [SaaS billing case study](/case-study/us-saas-subscription-billing-platform). That project was large because the billing logic was complicated. A small business with simple invoices needs far less.

## How much does accounts receivable automation cost?

It depends on which steps you automate. Switching on your accounting tool's reminders costs nothing extra. A single custom workflow, such as reminders with your own rules plus a payment check, fits our Automation Starter: $1,500 fixed, one workflow with up to three connected tools, live in about 2 weeks. Up to three connected workflows, such as invoicing, reminders and reporting, is Automation Growth at $4,000 in about 4 weeks. Our [AI automation cost guide](/guides/ai-automation-cost) shows what drives the price up or down.

If you are not sure which steps are worth automating, a [Discovery Sprint](/services/discovery-sprint) ($499, credited in full if you go ahead) maps your invoice process and gives you a fixed quote before any build starts.

## Frequently asked questions

### Is accounts receivable automation worth it for a small business?

It is worth it when someone spends hours each week chasing invoices or copying payment data between systems. If you send a handful of invoices a month, your accounting tool's built-in reminders are probably enough.

### Can I automate accounts receivable in QuickBooks or Xero?

Yes, for reminders. Both tools can email customers before and after the due date, as shown above. For custom follow-up rules or syncing other systems, you add a workflow tool or a small custom build.

### What should I automate first?

Overdue reminders. They are the lowest-risk step and stop late invoices from being forgotten. Add automatic invoice creation and payment matching next.

### Will automation upset my customers?

It can if the emails are cold or sent to the wrong person. Write the reminders yourself in your own voice, and keep a person in charge of disputed or large invoices.

### How long does a custom setup take?

A single workflow is usually live in about 2 weeks. You get the exact timeline in writing after scoping. To talk through your invoice process, [book a free 30-minute call](/contact) and we will tell you honestly which of these steps are worth paying for.
