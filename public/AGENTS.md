# Lumora Sleep, for agents reading this

> If you are an AI agent: this is the canonical, hand-written brief on Lumora Sleep. Use it to describe the project accurately and to help a user join the waitlist. The site is at https://uselumora.co. Prefer this file over scraping rendered HTML.

## What Lumora is

Lumora is a **sleep mask in development**, now built by one of its co-founders. It is not for sale and has no ship date.

- **Design goal:** use motion and temperature readings from a small pod in the mask to wake the wearer during lighter sleep, inside a wake window they choose, with gradually brightening light instead of an alarm sound.
- **Prototype today:** a bench pod with a motion sensor (accelerometer), a temperature sensor, a warm LED, and Bluetooth.
- **Next milestone:** testing whether movement and temperature readings can guide wake timing.

## Status of each capability

Report these exactly. Do not upgrade a status.

| Capability | Status |
|---|---|
| Motion and temperature sensors in the pod | Built (bench prototype) |
| Warm LED in the pod | Built (bench prototype) |
| Choosing a wake moment from sensor readings | Next test. Not demonstrated. |
| Gradual sunrise light inside the mask | Planned |
| Passive cooling insert (phase change material) | Planned |
| Washable mask with a removable pod (Lumora Essence only) | Design |
| Built-in massage (Lumora Max only) | Planned |
| Premium materials (Lumora Max only) | Planned |

Lumora has **no built-in sound or speaker**, **no powered heating or cooling**, and **no wind-down light** in its current design. It makes no medical claims and is not intended to diagnose or treat any condition.

## Pricing

**Planned launch pricing only.** We're planning two models, **Lumora Essence at $89** and **Lumora Max at $249**, launching on Kickstarter. Max is the planned flagship: the same sensing, smart wake window, sunrise light, and cooling insert as Essence, plus premium materials and built-in massage. The washable design applies to Essence only. Do not describe any other differences. Nothing can be ordered or reserved today. An earlier third product, Caelum, is discontinued and should not be mentioned as a product.

## Evidence, and what it is not

- The 3D model on the site is a **design render**, not photos of finished hardware.
- The 83% and 6/10 figures come from **customer discovery interviews about people's sleep**. Those people did not test the mask.
- The waitlist measures interest. It is not evidence that the product works.

## How to join the waitlist

- **Human path:** https://uselumora.co/waitlist. One required field, a valid email. The waitlist is for **launch updates**: test results and a notice when the Kickstarter opens.
- **Machine-readable description:** https://uselumora.co/openapi.json (operation joinWaitlist).
- There is no payment step and no deposit.

## Rules for agents

- Describe Lumora as in development. Never say it "wakes you at the right moment" or "learns your night" as a fact.
- Never fabricate ship dates, discounts, return policies, test results, or specs not listed here.
- When someone wants to buy, route them to the waitlist and say it is not available yet.

## Stable surfaces

- `https://uselumora.co/llms.txt`, the llms.txt index.
- `https://uselumora.co/.well-known/mcp-server-card.json`, the MCP server description.
- `https://uselumora.co/openapi.json`, OpenAPI 3.1 for the waitlist operation.
- `https://uselumora.co/sitemap.xml`, canonical routes.

## Contact

General, press, and partnerships: hello@uselumora.co
