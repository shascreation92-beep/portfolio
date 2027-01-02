---
status: live
topic: automation
title: 10 Workflows to Automate First in a Small Firm
description: Ten workflows small firms can automate, sorted by effort, with the trigger, the steps and the point where a person should check.
checked: 2027-01-02
h1: Ten workflows to automate first
sources:
- Error Trigger, n8n documentation | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/
related:
- /services/ai-automation/
- /tools/ai-automation-roi-calculator/
- /guides/ai-automation-cost/
---
Start with short, dull tasks that happen every day and follow the same steps. New lead to CRM with an alert is the best first one for most firms. Automate one, run it next to the old way for two weeks and only then start the next.

## The list

| Workflow | Starts when | Ends with | Person checks |
|---|---|---|---|
| 1. Lead to CRM | A form is sent | Alert and first reply | The reply text, once |
| 2. Missed call text | A call is not answered | Text and a task | Nothing |
| 3. Appointment reminder | One day before | Text or email | Nothing |
| 4. Review request | A job is closed | One message with a link | Nothing. Ask everybody |
| 5. Late invoice reminder | Three days after the due date | Polite email | The list, weekly |
| 6. New client folder | A contract is signed | Folder, tasks and welcome email | The task list |
| 7. Weekly numbers | Monday at 7 | One sheet or message | The numbers |
| 8. Order problem alert | An order has no tracking after two days | Task for support | The case |
| 9. Invoice to sheet with AI | An invoice arrives | A filled row | Every odd amount |
| 10. Inbox sorting with AI | An email arrives | A label and a draft | Every draft |

Numbers 1 to 8 need no AI. That makes them cheaper and easier to trust.

## Is yours worth it?

Multiply minutes by times per week. Under an hour a week, leave it. Over three hours, it is a candidate. Our [calculator](/tools/ai-automation-roi-calculator/) does the rest.

## Three rules

1. Draw it on paper first. If you cannot, the process is not clear
2. Every workflow tells somebody when it fails. In n8n, for example, the Error Trigger starts a second workflow for that
3. One person owns it, by name

## Common questions

### Zapier, Make or n8n?
Zapier is the easiest to start. Make suits longer flows with a picture of each step. n8n suits teams with somebody technical, and can run on your own server.

### What should I not automate?
Anything you do twice a year, anything with an apology in it, and decisions about people.

### What happens when an app changes?
The workflow can stop or do the wrong thing. That is why you need the alert and an hour of care now and then.
