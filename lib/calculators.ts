import type { ToolField, ToolResult, ToolSpec, ToolValues } from "./tool-form.ts";

/** No benchmarks in here. Every number comes from the visitor, and the starting values are examples. */

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const show = (value: number) => (!Number.isFinite(value) ? "–" : (Math.abs(value) >= 1000 ? whole : exact).format(value));
const number = (id: string, label: string, start: string, hint?: string): ToolField => ({ id, label, type: "number", start, hint });
const percent = (id: string, label: string, start: string, hint?: string): ToolField => ({ ...number(id, label, start, hint), max: 100 });

const missing = "Please fill in every box with a number of 0 or more. A share can be 100 at most.";

function calculator(id: string, fields: ToolField[], sum: (n: Record<string, number>) => ToolResult): ToolSpec {
  return {
    id,
    fields,
    run(values: ToolValues) {
      const numbers: Record<string, number> = {};
      for (const field of fields) {
        const text = (values[field.id] ?? "").trim();
        const value = text === "" ? NaN : Number(text);
        if (!Number.isFinite(value) || value < 0 || (field.max !== undefined && value > field.max)) return { error: missing };
        numbers[field.id] = value;
      }
      return sum(numbers);
    },
  };
}

export const seoRoi = calculator(
  "seo-roi",
  [
    number("cost", "SEO cost per month", "1500"),
    number("visits", "Extra visits per month you hope to reach", "2000"),
    number("ramp", "Months until you reach them", "9", "Visits grow evenly until then in this sum. Real growth is less even."),
    percent("rate", "Share of visitors that buy or ask (%)", "2"),
    number("profit", "Profit per order or customer", "60"),
  ],
  ({ cost, visits, ramp, rate, profit }) => {
    const perVisit = (rate / 100) * profit;
    let earned = 0;
    let covers: number | null = null;
    for (let month = 1; month <= 12; month++) {
      const inMonth = visits * (ramp > 0 ? Math.min(month / ramp, 1) : 1) * perVisit;
      if (covers === null && inMonth >= cost) covers = month;
      earned += inMonth;
    }
    const left = earned - cost * 12;
    return {
      main: [left < 0 ? "Lost in the first 12 months" : "Left after the first 12 months", show(Math.abs(left))],
      rows: [
        ["Spent in 12 months", show(cost * 12)],
        ["Profit from the extra visits", show(earned)],
        ["Extra visits per month that cover the cost", perVisit > 0 ? show(Math.ceil(cost / perVisit)) : "–"],
        ["First month that covers itself", covers === null ? "Not in the first year" : `Month ${covers}`],
        ["Left per month once you are there", show(visits * perVisit - cost)],
      ],
    };
  },
);

export const ppcRoi = calculator(
  "ppc-roi",
  [
    number("spend", "Ad spend per month", "3000"),
    number("fee", "Management and tool fees per month", "600"),
    number("click", "Average cost per click", "1.5"),
    percent("rate", "Share of clicks that buy (%)", "2.5"),
    number("order", "Average order value", "90"),
    percent("margin", "Margin before marketing (%)", "45", "What is left of an order after the product, packing, delivery and payment fees."),
  ],
  ({ spend, fee, click, rate, order, margin }) => {
    const clicks = click > 0 ? spend / click : 0;
    const orders = (clicks * rate) / 100;
    const sales = orders * order;
    const left = (sales * margin) / 100 - spend - fee;
    return {
      main: [left < 0 ? "Lost this month" : "Left after ads and fees", show(Math.abs(left))],
      rows: [
        ["Clicks", show(Math.round(clicks))],
        ["Orders", show(orders)],
        ["Sales", show(sales)],
        ["Return on ad spend", spend > 0 ? `${show(sales / spend)} for each 1` : "–"],
        ["Return you need to break even, fees included", spend > 0 && margin > 0 ? `${show((spend + fee) / (spend * (margin / 100)))} for each 1` : "–"],
        ["Most a click may cost, before fees", show((rate / 100) * order * (margin / 100))],
      ],
    };
  },
);

export const adsBudget = calculator(
  "google-ads-budget",
  [
    number("customers", "New customers you want per month", "10"),
    percent("close", "Share of leads that become customers (%)", "25"),
    percent("rate", "Share of clicks that call or fill in the form (%)", "8"),
    number("click", "Cost per click", "6", "Take it from Keyword Planner in your Google Ads account."),
    number("profit", "Profit per customer", "500"),
  ],
  ({ customers, close, rate, click, profit }) => {
    const leads = close > 0 ? customers / (close / 100) : Infinity;
    const clicks = rate > 0 ? leads / (rate / 100) : Infinity;
    const budget = clicks * click;
    return {
      main: ["Ad budget per month", show(budget)],
      rows: [
        ["Average budget per day", show(budget / 30.4)],
        ["Clicks you need", show(Math.ceil(clicks))],
        ["Leads you need", show(Math.ceil(leads))],
        ["Cost per lead", show(budget / leads)],
        ["Ad cost per customer", show(budget / customers)],
        ["Left per customer after ads", show(profit - budget / customers)],
      ],
      notes: [
        profit < budget / customers
          ? "A customer costs more than they bring in. Improve the page or the follow-up before you spend more."
          : "Fees for management are not in this sum. Add them before you decide.",
      ],
    };
  },
);

export const automationRoi = calculator(
  "ai-automation-roi",
  [
    number("minutes", "Minutes the task takes", "12"),
    number("times", "Times per week", "60"),
    number("hour", "Cost of one hour of staff time", "22", "Wages plus taxes and benefits."),
    percent("share", "Share the automation can take over (%)", "70", "Be careful here. Some cases always need a person."),
    number("setup", "Cost to build it", "1800"),
    number("monthly", "Tools, AI use and care per month", "90"),
  ],
  ({ minutes, times, hour, share, setup, monthly }) => {
    const hours = ((minutes * times) / 60) * (52 / 12) * (share / 100);
    const saved = hours * hour - monthly;
    const year = saved * 12 - setup;
    return {
      main: [year < 0 ? "Lost in the first year" : "Left after the first year", show(Math.abs(year))],
      rows: [
        ["Hours saved per month", show(hours)],
        ["Worth per month", show(hours * hour)],
        ["Worth per month after running costs", show(saved)],
        ["Months until it has paid for itself", saved > 0 ? show(setup / saved) : "Never, with these numbers"],
      ],
      notes: ["Saved hours are money only if somebody uses them for paid work or you pay fewer hours."],
    };
  },
);

export const websiteCost = calculator(
  "website-cost",
  [
    number("templates", "Different page layouts", "5", "Home, service, article, contact and so on."),
    number("layoutHours", "Hours to design and build one layout", "10"),
    number("pages", "Pages to fill", "15"),
    number("pageHours", "Hours to write and place one page", "3"),
    number("extras", "Hours for extras", "20", "Forms, booking, CRM link, moving old addresses, testing."),
    number("hour", "Price per hour", "60", "Use the rate in the quote you have."),
    number("running", "Hosting, domain, tools and care per year", "600"),
  ],
  ({ templates, layoutHours, pages, pageHours, extras, hour, running }) => {
    const hours = templates * layoutHours + pages * pageHours + extras;
    return {
      main: ["Cost to build", show(hours * hour)],
      rows: [
        ["Hours in total", show(hours)],
        ["Of that, layouts", show(templates * layoutHours)],
        ["Of that, writing and filling pages", show(pages * pageHours)],
        ["First year, with running costs", show(hours * hour + running)],
        ["Three years, with running costs", show(hours * hour + running * 3)],
      ],
    };
  },
);

export const seoCost = calculator(
  "seo-cost",
  [
    number("fix", "Pages to improve per month", "4"),
    number("fixHours", "Hours per improved page", "2"),
    number("fresh", "New pages per month", "2"),
    number("freshHours", "Hours per new page", "6"),
    number("technical", "Technical hours per month", "4"),
    number("report", "Hours for reports and calls per month", "2"),
    number("hour", "Price per hour", "75", "Divide a monthly quote by its hours to get this."),
  ],
  ({ fix, fixHours, fresh, freshHours, technical, report, hour }) => {
    const pages = fix * fixHours + fresh * freshHours;
    const hours = pages + technical + report;
    return {
      main: ["Cost per month", show(hours * hour)],
      rows: [
        ["Hours per month", show(hours)],
        ["Share spent on pages", hours > 0 ? `${show((pages / hours) * 100)}%` : "–"],
        ["Cost of one improved page", show(fixHours * hour)],
        ["Cost of one new page", show(freshHours * hour)],
        ["Cost per year", show(hours * hour * 12)],
      ],
      notes: ["If a quote is far below this sum, ask what is left out. If it is far above, ask what the extra hours are for."],
    };
  },
);

export const calculators = [seoRoi, ppcRoi, adsBudget, automationRoi, websiteCost, seoCost];
