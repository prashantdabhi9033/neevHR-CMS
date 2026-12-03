// HR & payroll glossary (spec §18). Each term: a plain definition, how it
// works, why HR cares, a worked example, and links into the product and the
// related guides. Statutory figures carry the review date in lib/seo.ts and
// the page shows a disclaimer; keep them in sync with the calculators.

import { moreGlossary } from "@/lib/glossary-more";

export type GlossaryTerm = {
  slug: string;
  term: string;
  /** Expanded name, e.g. "Employees' Provident Fund". */
  full?: string;
  /** One-sentence definition used as the meta description and lead. */
  short: string;
  definition: string;
  howItWorks: string[];
  whyHrCares: string;
  example: { title: string; lines: string[] };
  /** Common questions shown on the page (and as FAQPage data). Real questions only (audit SEO-02). */
  faqs?: { q: string; a: string }[];
  /** True when the term carries statutory rates or thresholds. */
  statutory?: boolean;
  product: { label: string; href: string }[];
  related: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
};

export const glossary: GlossaryTerm[] = [
  {
    slug: "hrms",
    term: "HRMS",
    full: "Human Resource Management System",
    short:
      "An HRMS is software that manages employee records, attendance, leave, payroll, recruitment, performance and HR reporting from one central system.",
    definition:
      "A Human Resource Management System (HRMS) is the software an organisation uses to run its people processes end to end. It holds the employee master and then layers the operational HR functions on top: attendance and leave, payroll and statutory deductions, recruitment and onboarding, performance and compensation, documents, exits and reporting.",
    howItWorks: [
      "Every module reads from and writes to the same employee record, so a transfer or salary revision entered once is visible to payroll, attendance and reports.",
      "Policies such as leave rules, shift timings and pay structures are configured once and assigned to groups of employees.",
      "Managers approve requests in a workflow, and employees see their own data through self-service.",
      "Reports and dashboards are built on the same data, so HR, finance and leadership look at one version of the numbers.",
    ],
    whyHrCares:
      "Without an HRMS, the same employee exists in several spreadsheets and point tools that drift apart. Payroll errors, missed statutory deadlines and slow month-end closes usually trace back to that duplication. An HRMS removes the re-keying and gives an audit trail for every change.",
    example: {
      title: "One change, many effects",
      lines: [
        "An employee is promoted with effect from 1 October.",
        "The HRMS saves the new grade and salary with the date they take effect.",
        "October payroll picks up the revised salary and statutory deductions automatically.",
        "The org chart, headcount report and cost reports reflect the change from the same date.",
      ],
    },
    product: [
      { label: "HRMS software for Indian companies", href: "/hrms" },
      { label: "Employee records", href: "/features/employees" },
      { label: "All modules", href: "/features" },
    ],
    related: [
      { label: "HRIS", href: "/glossary/hris" },
      { label: "Employee self-service", href: "/glossary/employee-self-service" },
      { label: "How to choose an HRMS in India", href: "/best-hrms-software-india" },
    ],
  },
  {
    slug: "hris",
    term: "HRIS",
    full: "Human Resource Information System",
    short:
      "An HRIS is a system of record for employee information. In practice the term overlaps heavily with HRMS, which usually implies broader process coverage such as payroll and talent.",
    definition:
      "A Human Resource Information System (HRIS) stores and organises employee data: personal details, job history, organisation structure, documents and basic HR transactions. The term is older and narrower than HRMS. Vendors use HRIS, HRMS and HCM loosely, so compare actual capabilities rather than labels.",
    howItWorks: [
      "An HRIS centres on the employee master: who works here, in which role, reporting to whom, on what terms.",
      "An HRMS usually adds operational processes on top of that record, such as attendance, leave, payroll and performance.",
      "HCM (Human Capital Management) is often used for suites that add strategic talent functions such as succession and workforce planning.",
    ],
    whyHrCares:
      "When evaluating software, the label matters less than coverage. A buyer who needs payroll with PF, ESI, PT and TDS should confirm those are native rather than assume them from the word HRIS or HRMS.",
    example: {
      title: "Reading a vendor claim",
      lines: [
        "Vendor A calls its product an HRIS and covers employee records and leave.",
        "Vendor B calls its product an HRMS and covers records, attendance, payroll and statutory filing outputs.",
        "For an Indian company running monthly payroll, Vendor B's scope is the relevant comparison.",
        "Check whether statutory outputs (ECR, ESIC file, Form 24Q) are produced by the product itself",
      ],
    },
    faqs: [
      { q: "Is HRIS the same as HRMS?", a: "The terms overlap. HRIS usually means the employee system of record, while HRMS usually adds operational processes such as attendance, leave and payroll. Vendors use the words loosely, so compare actual features rather than labels." },
      { q: "What data does an HRIS hold?", a: "Personal and contact details, job and grade, department and location, reporting line, employment dates and history, documents and statutory identifiers such as PAN, UAN and ESI number." },
      { q: "When does a company outgrow a basic HRIS?", a: "Usually when payroll, attendance and leave run in separate tools and have to be reconciled every month, or when the company starts working in several states with different PT and LWF rules." },
    ],
    product: [
      { label: "HRMS software", href: "/hrms" },
      { label: "Employee records", href: "/features/employees" },
    ],
    related: [
      { label: "HRMS", href: "/glossary/hrms" },
      { label: "HRMS comparison guide", href: "/compare" },
    ],
  },
  {
    slug: "pf",
    term: "PF",
    full: "Employees' Provident Fund (EPF)",
    short:
      "PF (EPF) is India's mandatory retirement savings scheme run by EPFO, funded by employee and employer contributions of 12% of PF wages each.",
    statutory: true,
    definition:
      "The Employees' Provident Fund is a statutory retirement savings scheme administered by the Employees' Provident Fund Organisation (EPFO). Covered establishments deduct the employee's share from salary, add the employer's share, and remit both every month through an Electronic Challan cum Return (ECR).",
    howItWorks: [
      "Employee contribution: 12% of PF wages (basic plus dearness allowance).",
      "Employer contribution: 12% of PF wages, of which 8.33% goes to the Employees' Pension Scheme (EPS) on wages up to the ceiling of ₹25,000 (a maximum of ₹2,083 a month from 17 September 2026; ₹1,250 before) and the balance to EPF.",
      "The PF wage ceiling is ₹25,000 a month from 17 September 2026. EPS and EDLI use the same ceiling. Employees earning up to ₹25,000 must be covered; employers may contribute on actual wages above the ceiling.",
      "Employers also pay EDLI (0.5%, on wages up to ₹25,000) and EPF administration charges (0.5%, minimum ₹500 a month per establishment).",
      "Commentary differs on whether EPS and EDLI also moved to the ₹25,000 ceiling; this is how NeevHR applies it, so confirm the basis with your CA or PF consultant.",
      "PF wage is usually basic + DA, but allowances paid to all employees can count as PF wages (Supreme Court, 2019), and under the Code's wage definition allowances above 50% of total pay are added back.",
      "Each member has a Universal Account Number (UAN) that stays with them across employers.",
    ],
    whyHrCares:
      "PF is due monthly, is audited by EPFO, and attracts interest and damages when paid late. The choice of PF basis (capped at ₹25,000 or on actual basic) also changes take-home pay and cost to company, so it must be applied consistently.",
    example: {
      title: "Basic of ₹30,000, contribution capped at ₹25,000",
      lines: [
        "Employee PF: 12% × ₹25,000 = ₹3,000",
        "Employer EPS: 8.33% × ₹25,000 = ₹2,083",
        "Employer EPF: ₹3,000 − ₹2,083 = ₹917",
        "Total remitted to EPF and EPS: ₹6,000, plus EDLI and admin charges",
      ],
    },
    product: [
      { label: "Payroll with PF, ESI, PT and TDS", href: "/payroll" },
      { label: "Statutory compliance", href: "/features/compliance" },
      { label: "India payroll", href: "/india-payroll" },
    ],
    related: [
      { label: "PF calculator", href: "/tools/pf-calculator" },
      { label: "EPF explained", href: "/blog/epf-explained-contribution-uan-withdrawal" },
      { label: "Basic salary", href: "/glossary/basic-salary" },
    ],
    sources: [{ label: "EPFO", href: "https://www.epfindia.gov.in/" }],
  },
  {
    slug: "esi",
    term: "ESI",
    full: "Employees' State Insurance",
    short:
      "ESI is a contributory health and social security scheme run by ESIC for employees earning up to ₹21,000 a month in gross wages.",
    statutory: true,
    definition:
      "Employees' State Insurance provides medical care and cash benefits (sickness, maternity, disablement and dependants' benefits) to insured employees and their families. It is administered by the Employees' State Insurance Corporation (ESIC) and funded by employee and employer contributions.",
    howItWorks: [
      "Coverage applies to employees with gross wages up to ₹21,000 a month (₹25,000 for persons with disability) in covered establishments.",
      "Employee contribution: 0.75% of gross wages. Employer contribution: 3.25% of gross wages.",
      "Employees whose average daily wage is up to ₹176 are exempt from their share; the employer still contributes.",
      "Eligibility is fixed for a contribution period (April to September, October to March). An employee who crosses ₹21,000 mid-period stays covered until the period ends.",
      "Contributions are due by the 15th of the following month.",
    ],
    whyHrCares:
      "ESI applicability moves with gross pay, so increments, overtime and arrears can change who is covered. Getting the contribution-period rule wrong is a common source of under-deduction.",
    example: {
      title: "Gross wages of ₹18,000 a month",
      lines: [
        "Employee ESI: 0.75% × ₹18,000 = ₹135",
        "Employer ESI: 3.25% × ₹18,000 = ₹585",
        "Total deposit: ₹720 for the month",
      ],
    },
    product: [
      { label: "Payroll", href: "/payroll" },
      { label: "Statutory compliance", href: "/features/compliance" },
    ],
    related: [
      { label: "ESI calculator", href: "/tools/esi-calculator" },
      { label: "ESI explained", href: "/blog/esi-eligibility" },
      { label: "Gross salary", href: "/glossary/gross-salary" },
    ],
    sources: [{ label: "ESIC", href: "https://www.esic.gov.in/" }],
  },
  {
    slug: "pt",
    term: "PT",
    full: "Professional Tax",
    short:
      "Professional Tax is a state-levied tax on employment, deducted from salary by employers in states that impose it, capped at ₹2,500 a year by the Constitution.",
    statutory: true,
    definition:
      "Professional Tax is levied by state governments under Article 276 of the Constitution, which caps it at ₹2,500 per person per year. Slabs, deduction months and filing frequency differ by state, and several states and union territories do not levy it at all.",
    howItWorks: [
      "The employer deducts PT from salary according to the slab for the state where the employee works.",
      "Some states vary the amount by month, for example a higher deduction in February or March so the annual total reaches the cap.",
      "Employers register, deposit and file PT returns with the state authority on the state's schedule.",
    ],
    whyHrCares:
      "A company with offices in several states runs several PT regimes at once. The work location on the employee record, not the head office, decides which slab applies.",
    example: {
      title: "Two employees, same salary, different states",
      lines: [
        "Employee A works in a state that levies PT: the state slab is deducted each month.",
        "Employee B works in a state with no PT: nothing is deducted.",
        "The payroll must pick the slab from each employee's work location.",
        "Maharashtra, man earning above ₹10,000: ₹200 a month and ₹300 in February, ₹2,500 a year",
      ],
    },
    faqs: [
      { q: "Which states do not levy professional tax?", a: "Several states and union territories do not levy PT, including Delhi, Haryana, Uttar Pradesh and Rajasthan. Employees working there have no PT deduction, even if the company's head office is in a PT state." },
      { q: "Is professional tax deductible for income tax?", a: "Under the old tax regime, PT paid is deducted from salary income. The new tax regime does not allow this deduction." },
      { q: "Who pays PT when an employee moves between states?", a: "The state of the employee's work location in each month decides the slab. On a transfer, payroll should switch states from the effective date of the move." },
    ],
    product: [
      { label: "India payroll", href: "/india-payroll" },
      { label: "Statutory compliance", href: "/features/compliance" },
    ],
    related: [
      { label: "Professional Tax by state", href: "/blog/professional-tax-by-state-india" },
      { label: "LWF", href: "/glossary/lwf" },
    ],
  },
  {
    slug: "lwf",
    term: "LWF",
    full: "Labour Welfare Fund",
    short:
      "Labour Welfare Fund is a state-level contribution, made by employees and employers in states that have an LWF Act, to fund welfare schemes for workers.",
    statutory: true,
    definition:
      "Labour Welfare Fund contributions are set by individual state Acts. The amounts are small, but the rules differ by state: who is covered, the employee and employer shares, and whether the contribution is monthly, half-yearly or annual.",
    howItWorks: [
      "The employer deducts the employee's share from salary in the months the state specifies and adds the employer's share.",
      "Contributions are deposited with the state Labour Welfare Board by the state's due dates.",
      "Some states apply a wage limit; others cover all employees in covered establishments.",
    ],
    whyHrCares:
      "LWF is easy to miss because it is infrequent. A payroll that handles it state by state avoids year-end surprises during labour inspections.",
    example: {
      title: "A half-yearly LWF state",
      lines: [
        "Deductions happen only in the two months the state specifies, for example June and December.",
        "In other months no LWF appears on the payslip.",
        "Gujarat: ₹6 employee and ₹12 employer, in June and December",
        "Maharashtra: ₹25 employee and ₹75 employer, in June and December",
      ],
    },
    faqs: [
      { q: "Which states have a Labour Welfare Fund?", a: "Several states have an LWF Act, including Maharashtra, Karnataka, Gujarat, Tamil Nadu and Haryana, and the amounts and months differ in each. Our state-wise guide lists the current rules." },
      { q: "Is LWF deducted for every employee?", a: "Not always. Each state Act decides who is covered: some exclude managerial or supervisory staff above a wage limit, and some apply only to establishments above a minimum size. The employee's work location decides which state's rules apply." },
      { q: "What if LWF is not deducted on time?", a: "The employer remains liable to pay both shares to the state Labour Welfare Board, and late payment can attract interest or penalties under the state Act. Because the deduction months are few, a missed month is easy to overlook until an inspection." },
    ],
    product: [
      { label: "India payroll", href: "/india-payroll" },
      { label: "Statutory compliance", href: "/features/compliance" },
    ],
    related: [
      { label: "LWF state by state", href: "/blog/labour-welfare-fund-state-wise" },
      { label: "PT", href: "/glossary/pt" },
      { label: "Payroll compliance", href: "/payroll" },
    ],
  },
  {
    slug: "gratuity",
    term: "Gratuity",
    short:
      "Gratuity is a lump-sum benefit paid to an employee on leaving after at least five years of continuous service, calculated as 15/26 of last drawn wages for each completed year.",
    statutory: true,
    definition:
      "Gratuity rewards long service. It was governed by the Payment of Gratuity Act, 1972 and is now part of the Code on Social Security, 2020, which the Government brought into force from 21 November 2025. The Code also extends gratuity to fixed-term employees after one year of service. State and central rules under the Code are still being finalised in places, so confirm the rule that applies to your establishment.",
    howItWorks: [
      "Formula for covered employees: 15 × last drawn wages (basic plus DA) × completed years of service ÷ 26.",
      "A part year of more than six months is usually rounded up to a full year.",
      "The five-year condition does not apply on death or disablement.",
      "The statutory ceiling is ₹20 lakh, which is also the income-tax exemption limit for most private-sector employees.",
    ],
    whyHrCares:
      "Gratuity is a real liability that grows every year. It must be paid within 30 days of becoming payable, and it feeds full and final settlement.",
    example: {
      title: "Last drawn basic + DA of ₹40,000, 7 years 8 months of service",
      lines: [
        "Service rounded to 8 years (the 8 months exceed six months).",
        "Gratuity = 15 × ₹40,000 × 8 ÷ 26 = ₹1,84,615",
      ],
    },
    product: [
      { label: "Exit and full & final settlement", href: "/features/exit" },
      { label: "Payroll", href: "/payroll" },
    ],
    related: [
      { label: "Gratuity calculator", href: "/tools/gratuity-calculator" },
      { label: "Gratuity in India", href: "/blog/gratuity-in-india-eligibility-formula-tax" },
      { label: "Full and final settlement", href: "/glossary/full-and-final-settlement" },
    ],
    sources: [
      { label: "Ministry of Labour & Employment", href: "https://labour.gov.in/" },
    ],
  },
  {
    slug: "ctc",
    term: "CTC",
    full: "Cost to Company",
    short:
      "CTC is the total annual cost an employer incurs for an employee: gross salary plus employer contributions such as PF, and sometimes gratuity and insurance.",
    definition:
      "Cost to Company is the figure most Indian offer letters quote. It is not what the employee receives. It adds the employer's statutory contributions and some benefits to the gross salary, so take-home pay is always lower than CTC ÷ 12.",
    howItWorks: [
      "Gross salary = the earnings paid to the employee (basic, HRA, allowances).",
      "CTC = gross salary + employer PF + other employer-paid items the company chooses to include, such as gratuity provision or insurance.",
      "Net (take-home) pay = gross salary − employee deductions such as employee PF, ESI, PT and TDS.",
    ],
    whyHrCares:
      "Which employer costs sit inside CTC is a policy choice. It must be applied the same way in offers, salary revisions and payroll, or employees see numbers that do not reconcile.",
    example: {
      title: "Annual CTC of ₹9,00,000",
      lines: [
        "Employer PF of ₹36,000 a year (12% of the ₹25,000 ceiling) is included in CTC.",
        "Gross salary = ₹9,00,000 − ₹36,000 = ₹8,64,000 (₹72,000 a month).",
        "Take-home is gross minus employee PF, PT and TDS.",
        "If the company also includes a gratuity provision of 4.81% of basic, gross falls by that amount too",
      ],
    },
    faqs: [
      { q: "Is gratuity part of CTC?", a: "It depends on the company. Many include a gratuity provision in CTC, commonly about 4.81% of basic (15 ÷ 26 of a month's basic for each year, spread over 12 months). Others leave it out because it is paid only on exit after the qualifying service." },
      { q: "Why did some salaries change when the PF ceiling rose?", a: "Where CTC includes employer PF and the employer contributes on capped wages, the ceiling rise from ₹15,000 to ₹25,000 from 17 September 2026 raised the maximum employer PF from ₹1,800 to ₹3,000 a month. If CTC stays the same, gross salary falls by the difference unless the company revises CTC." },
      { q: "Is employer ESI part of CTC?", a: "For employees covered by ESI, many companies include the employer's 3.25% ESI contribution in CTC, in the same way as employer PF. As with gratuity, the rule should be stated in the offer letter and applied the same way to everyone." },
    ],
    product: [
      { label: "Compensation", href: "/features/compensation" },
      { label: "Payroll", href: "/payroll" },
    ],
    related: [
      { label: "Take-home salary calculator", href: "/tools/take-home-salary-calculator" },
      { label: "CTC breakup explained", href: "/blog/salary-structure-ctc-breakup-explained" },
      { label: "Gross salary", href: "/glossary/gross-salary" },
      { label: "Net salary", href: "/glossary/net-salary" },
    ],
  },
  {
    slug: "gross-salary",
    term: "Gross salary",
    short:
      "Gross salary is the total of all earnings paid to an employee in a period, before any deductions such as PF, ESI, PT or TDS.",
    definition:
      "Gross salary covers basic pay, HRA, special and other allowances, overtime and any other earnings for the period. It is the base for ESI eligibility and contributions, and the starting point for computing net pay.",
    howItWorks: [
      "Gross = sum of all earning components for the month, after loss-of-pay adjustments.",
      "Employer contributions (for example employer PF) are not part of gross; they sit in CTC.",
      "ESI applicability is tested on gross wages, not on CTC.",
    ],
    whyHrCares:
      "Whether an allowance counts in gross decides ESI coverage and can affect PF and bonus. Structures should be designed with those tests in mind.",
    example: {
      title: "Monthly earnings",
      lines: [
        "Basic ₹30,000 + HRA ₹15,000 + Special allowance ₹20,000 = Gross ₹65,000",
        "Employer PF of ₹3,000 is not part of gross; it sits in CTC",
        "ESI: not applicable, because gross is above ₹21,000",
      ],
    },
    faqs: [
      { q: "What is the difference between gross salary and CTC?", a: "Gross salary is what the employee earns before deductions. CTC adds the employer's own costs, such as employer PF, and sometimes a gratuity provision or insurance. An offer of ₹9,00,000 CTC that includes ₹36,000 of employer PF gives a gross salary of ₹8,64,000 a year." },
      { q: "Are overtime, arrears and incentives part of gross?", a: "Yes. Any earning paid for the month, including overtime, arrears and incentives, is part of that month's gross salary, so gross can vary even when the salary structure does not change." },
      { q: "Are expense reimbursements part of gross salary?", a: "Reimbursement of actual business expenses against bills, such as travel claims, repays money the employee spent and is usually kept out of gross. A fixed allowance paid regardless of spending is an earning and counts in gross." },
    ],
    product: [{ label: "Payroll", href: "/payroll" }],
    related: [
      { label: "CTC", href: "/glossary/ctc" },
      { label: "Net salary", href: "/glossary/net-salary" },
      { label: "ESI", href: "/glossary/esi" },
    ],
  },
  {
    slug: "net-salary",
    term: "Net salary",
    short:
      "Net salary (take-home pay) is what the employee actually receives: gross salary minus deductions such as employee PF, ESI, PT, TDS and loan recoveries.",
    definition:
      "Net salary is the amount credited to the employee's bank account. It is gross earnings less statutory deductions (employee PF, ESI, PT, LWF, TDS) and any other recoveries such as loan EMIs, advances or notice-period recovery.",
    howItWorks: [
      "Net = gross − employee PF − employee ESI − PT − LWF − TDS − other recoveries.",
      "Payroll teams usually compare this month's net with last month's to catch errors before approval.",
    ],
    whyHrCares:
      "Net pay is what employees notice. Unexplained swings from arrears, LOP or tax changes generate most payroll queries.",
    example: {
      title: "From gross to net",
      lines: [
        "Gross ₹65,000 − PF ₹3,000 − PT ₹200 − TDS ₹3,000 = Net ₹58,800",
        "ESI: not deducted, because gross is above ₹21,000",
        "LWF: deducted only in the months the state specifies",
      ],
    },
    faqs: [
      { q: "Is net salary the same as in-hand salary?", a: "Yes, in everyday use both mean the amount credited to the employee's bank account after every deduction for the month. It changes from month to month when there is loss of pay, an arrear, variable pay or a change in TDS." },
      { q: "Why is net salary lower than CTC divided by 12?", a: "CTC includes costs the employer pays that never reach the employee, such as employer PF and, in some companies, a gratuity provision or insurance. Net salary then also removes the employee's own deductions, such as employee PF, PT and TDS, from gross salary." },
      { q: "Is there a limit on deductions from salary?", a: "Yes. Under the Code on Wages, 2019, deductions are limited to the kinds the law allows, such as tax, statutory contributions, recovery of advances and loans and deductions for absence, and in total they generally cannot exceed 50% of the wages for the period." },
    ],
    product: [
      { label: "Payroll", href: "/payroll" },
      { label: "Employee self-service", href: "/mobile" },
    ],
    related: [
      { label: "Take-home salary calculator", href: "/tools/take-home-salary-calculator" },
      { label: "Gross salary", href: "/glossary/gross-salary" },
    ],
  },
  {
    slug: "basic-salary",
    term: "Basic salary",
    short:
      "Basic salary is the fixed core component of pay. Many statutory calculations, including PF, gratuity and HRA exemption, are based on it.",
    statutory: true,
    definition:
      "Basic salary is the foundation of an Indian salary structure. It usually forms a significant share of gross pay. The Labour Codes define 'wages' so that, if excluded allowances exceed 50% of total remuneration, the excess is added back to wages, which pushes structures towards a higher basic.",
    howItWorks: [
      "PF is computed on basic plus DA (subject to the ₹25,000 ceiling where the employer caps it).",
      "Gratuity uses last drawn basic plus DA.",
      "HRA exemption uses basic as one of its three limbs.",
    ],
    whyHrCares:
      "Changing the basic percentage changes PF, gratuity and tax for every employee. It should be a deliberate, documented structure decision.",
    example: {
      title: "Basic at 50% of gross",
      lines: [
        "Gross ₹60,000, basic ₹30,000.",
        "PF on actual basic: 12% × ₹30,000 = ₹3,600; PF capped at ₹25,000: ₹3,000.",
        "Gratuity builds at 15 ÷ 26 × ₹30,000 = ₹17,308 for each year of service",
      ],
    },
    faqs: [
      { q: "What percentage of salary should basic be?", a: "There is no single legal percentage. Under the Labour Codes' definition of wages, if the allowances excluded from wages are more than 50% of total remuneration, the excess is added back to wages for PF, gratuity and bonus. Many structures now keep basic plus DA at about half of total pay for that reason." },
      { q: "Does a higher basic reduce take-home pay?", a: "It can. A higher basic increases PF where it is paid on actual basic, which lowers take-home pay. Where PF is capped at the ₹25,000 ceiling, the effect stops at the cap." },
      { q: "Is DA part of basic salary?", a: "Dearness Allowance is a separate component, common in manufacturing and the public sector, and is usually revised for inflation. For PF, gratuity and bonus calculations, basic and DA are added together." },
    ],
    product: [
      { label: "Payroll structures", href: "/payroll" },
      { label: "Compensation", href: "/features/compensation" },
    ],
    related: [
      { label: "PF", href: "/glossary/pf" },
      { label: "HRA", href: "/glossary/hra" },
      { label: "Gratuity", href: "/glossary/gratuity" },
    ],
  },
  {
    slug: "hra",
    term: "HRA",
    full: "House Rent Allowance",
    short:
      "HRA is a salary allowance for rented housing. Under the old tax regime part of it can be exempt: the least of actual HRA, 50% or 40% of basic, and rent paid minus 10% of basic.",
    statutory: true,
    definition:
      "House Rent Allowance is paid to help employees meet rent. Its exemption is available only to employees who pay rent and choose the old tax regime. Under the new regime HRA is fully taxable. From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act, so the section numbers you may know (such as 10(13A)) are renumbered; the three-limb test is carried forward.",
    howItWorks: [
      "Exempt HRA is the least of: (1) actual HRA received, (2) 50% of basic for metro cities or 40% for others, (3) rent paid minus 10% of basic.",
      "From tax year 2026-27 the 50% limb applies in eight cities: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad (rule 279, Income-tax Rules, 2026); earlier years used only the first four.",
      "Employees declare rent during the year and submit proof before the year-end so TDS can reflect the exemption.",
    ],
    whyHrCares:
      "HRA exemption is one of the largest drivers of old-regime TDS. Proof collection and regime choice must be handled before the last quarter to avoid a TDS spike in February and March.",
    example: {
      title: "Basic ₹40,000, HRA ₹20,000, rent ₹18,000, non-metro",
      lines: [
        "Actual HRA: ₹20,000",
        "40% of basic: ₹16,000",
        "Rent − 10% of basic: ₹18,000 − ₹4,000 = ₹14,000",
        "Exempt HRA = ₹14,000 a month; taxable HRA = ₹6,000",
      ],
    },
    product: [
      { label: "Payroll and TDS", href: "/payroll" },
      { label: "Benefits and declarations", href: "/features/benefits" },
    ],
    related: [
      { label: "HRA calculator", href: "/tools/hra-calculator" },
      { label: "HRA exemption explained", href: "/blog/hra-exemption-explained" },
    ],
    sources: [{ label: "Income Tax Department", href: "https://www.incometax.gov.in/" }],
  },
  {
    slug: "lop",
    term: "LOP",
    full: "Loss of Pay",
    short:
      "LOP (loss of pay) is unpaid absence. Salary is reduced in proportion to the days of LOP, which also reduces PF, ESI and other wage-linked amounts.",
    definition:
      "Loss of Pay applies when an employee is absent without paid leave to cover it, or takes leave the policy treats as unpaid. The month's salary is prorated for the payable days.",
    howItWorks: [
      "Payable days = days in the pay period − LOP days (the divisor, calendar days or a fixed 26 or 30, is a policy choice).",
      "Each earning component is reduced in proportion, and wage-linked statutory contributions fall with it.",
      "LOP discovered after payroll closes is usually reversed or recovered in a later month as an arrear.",
    ],
    whyHrCares:
      "LOP depends on attendance and leave being final before payroll runs. Late regularisations are the main reason for LOP reversals.",
    example: {
      title: "Gross ₹31,000, 31-day month, 2 LOP days",
      lines: [
        "Payable days = 29",
        "Gross payable = ₹31,000 × 29 ÷ 31 = ₹29,000",
        "With a fixed 30-day divisor instead: ₹31,000 × 28 ÷ 30 = ₹28,933",
        "The divisor is set in the payroll policy and applied the same way every month",
      ],
    },
    faqs: [
      { q: "Does loss of pay reduce PF and ESI?", a: "Usually, yes. PF is calculated on the basic and DA actually paid, so a lower basic after LOP means a lower PF contribution, unless the employer contributes on a fixed amount. ESI is a percentage of the gross actually paid for the month." },
      { q: "Are weekends inside an LOP period counted as LOP?", a: "That depends on the leave policy. Under a sandwich rule, a weekly off or holiday that falls between two LOP days is also treated as LOP; many companies do not apply the rule. Whatever the choice, it should be written into the policy and applied the same way to everyone." },
      { q: "Can LOP be reversed after salary is paid?", a: "Yes. If leave or a regularisation for an LOP day is approved after payroll closes, the amount deducted is paid back as an arrear in the next payroll run." },
    ],
    product: [
      { label: "Attendance", href: "/features/attendance" },
      { label: "Leave", href: "/features/leave" },
      { label: "Payroll", href: "/payroll" },
    ],
    related: [
      { label: "Attendance and overtime rules", href: "/blog/attendance-and-overtime-rules-in-india" },
      { label: "Monthly payroll process", href: "/blog/monthly-payroll-checklist" },
    ],
  },
  {
    slug: "full-and-final-settlement",
    term: "Full and final settlement",
    full: "F&F",
    short:
      "Full and final settlement is the last payment to a leaving employee: pending salary, leave encashment, gratuity and bonus, minus recoveries such as notice shortfall and loans.",
    statutory: true,
    definition:
      "Full and final settlement closes the financial relationship with a departing employee. The Code on Wages, 2019, in force from 21 November 2025, requires wages to be paid within two working days of separation. Company policy and older timelines of 30 to 45 days should be reviewed against it.",
    howItWorks: [
      "Earnings: salary for days worked in the last month, leave encashment, gratuity if eligible, bonus and any reimbursements due.",
      "Recoveries: notice-period shortfall, outstanding loans and advances, unreturned assets and excess leave taken.",
      "TDS is recomputed on the final figures, and Form 16 is issued for the year.",
    ],
    whyHrCares:
      "F&F depends on clearance from several teams. Delays create disputes and, under the Labour Codes, compliance exposure.",
    example: {
      title: "A simple F&F",
      lines: [
        "Salary for 12 days: ₹24,000",
        "Leave encashment: ₹18,000",
        "Loan balance recovered: −₹10,000",
        "Net payable: ₹32,000 (before TDS)",
        "Gratuity, if the employee is eligible, is added as a separate statutory amount",
      ],
    },
    faqs: [
      { q: "How soon must the full and final settlement be paid?", a: "Under the Code on Wages, 2019, wages due must be paid within two working days of the employee's removal, dismissal, retrenchment or resignation. Gratuity is a separate statutory payment and must be paid within 30 days of becoming payable." },
      { q: "Is leave encashment at exit taxable?", a: "For employees outside government service, leave encashment received at retirement or resignation is exempt from tax up to the limit in the Income-tax Act, last revised to ₹25,00,000; any amount above the limit is taxable." },
      { q: "What can be recovered from the settlement?", a: "Usually a notice-period shortfall, outstanding loans and salary advances, and the value of assets not returned, as set out in the appointment letter and company policy. Each recovery should be shown as a separate line so the employee can check it." },
    ],
    product: [
      { label: "Full & final settlement in NeevHR", href: "/features/full-and-final-settlement" },
      { label: "Exit management", href: "/features/exit" },
    ],
    related: [
      { label: "Full and final settlement explained", href: "/blog/full-and-final-settlement-explained" },
      { label: "Gratuity calculator", href: "/tools/gratuity-calculator" },
      { label: "Notice period and buyout", href: "/blog/notice-period-and-buyout-explained" },
    ],
    sources: [
      { label: "Ministry of Labour & Employment", href: "https://labour.gov.in/" },
    ],
  },
  {
    slug: "employee-self-service",
    term: "Employee self-service",
    full: "ESS",
    short:
      "Employee self-service (ESS) lets employees view and update their own HR information, apply for leave, see payslips and raise requests without going through HR.",
    definition:
      "Employee self-service is the part of an HRMS employees use directly. Instead of emailing HR for a payslip or a leave balance, they log in and do it themselves, and managers approve requests in the same system.",
    howItWorks: [
      "Employees see their profile, attendance, leave balances, payslips and tax declarations.",
      "Requests (leave, regularisation, expenses, profile changes) route to the right approver through configured workflows.",
      "Sensitive changes, such as bank details, can require HR approval before they take effect.",
    ],
    whyHrCares:
      "ESS removes the routine queries that consume HR time and gives employees a record of every request and approval.",
    example: {
      title: "Leave without email",
      lines: [
        "The employee checks the balance and applies for two days of leave.",
        "The manager approves from the inbox.",
        "Attendance and payroll see the approved leave automatically.",
        "The leave balance updates as soon as the request is approved",
        "The employee can see the approval and the updated balance without asking HR",
      ],
    },
    faqs: [
      { q: "Can employees use self-service on a phone?", a: "In NeevHR, employees use self-service on the web, including from a phone browser, today. The NeevHR mobile app for Android and iPhone is built and coming to Google Play and the App Store." },
      { q: "Which changes should still need HR approval?", a: "Changes that affect pay or compliance, such as a new bank account, PAN or a change to the salary structure, are better routed to HR for approval before they take effect. Routine requests such as leave can go straight to the manager." },
      { q: "What do employees use self-service for most?", a: "Payslips, leave balances and applications, attendance corrections, tax declarations with proofs and expense claims. These are also the questions HR teams otherwise answer by email." },
    ],
    product: [
      { label: "Self-service and mobile", href: "/mobile" },
      { label: "Leave", href: "/features/leave" },
    ],
    related: [
      { label: "HRMS", href: "/glossary/hrms" },
      { label: "Leave types in India", href: "/blog/leave-types-in-india-explained" },
    ],
  },
];

glossary.push(...moreGlossary);

export const glossaryBySlug = Object.fromEntries(glossary.map((g) => [g.slug, g]));

// How each term is written in articles. Acronyms match case-sensitively so "tan" or "pt" in
// ordinary words never count; phrases match in any case.
const TERM_PATTERNS: Record<string, RegExp> = {
  hrms: /\bHRMS\b/,
  hris: /\bHRIS\b/,
  pf: /\bE?PF\b|provident fund/i,
  esi: /\bESIC?\b|employees' state insurance/i,
  pt: /\bPT\b|professional tax/i,
  lwf: /\bLWF\b|labour welfare fund/i,
  gratuity: /gratuity/i,
  ctc: /\bCTC\b|cost to company/i,
  "gross-salary": /gross salary|gross pay/i,
  "net-salary": /net salary|net pay|take-home/i,
  "basic-salary": /basic salary|basic pay|basic and DA/i,
  hra: /\bHRA\b|house rent allowance/i,
  lop: /\bLOP\b|loss of pay/i,
  "full-and-final-settlement": /full and final|full & final|\bF&F\b/i,
  "employee-self-service": /\bESS\b|self-service/i,
  eps: /\bEPS\b|employees' pension scheme/i,
  edli: /\bEDLI\b/,
  vpf: /\bVPF\b|voluntary provident fund/i,
  "form-12bb": /form 12BB|form 124\b/i,
  tan: /\bTAN\b/,
  regularisation: /regularisation|regularization/i,
  ecr: /\bECR\b|electronic challan/i,
};

// Glossary terms an article mentions, in order of first mention, so each post links the
// definitions it relies on and every glossary page is linked from the posts that use it.
export function glossaryTermsIn(text: string, limit = 8): GlossaryTerm[] {
  const hits: { at: number; g: GlossaryTerm }[] = [];
  for (const g of glossary) {
    const re = TERM_PATTERNS[g.slug];
    const at = re ? text.search(re) : -1;
    if (at >= 0) hits.push({ at, g });
  }
  return hits.sort((a, b) => a.at - b.at).slice(0, limit).map((h) => h.g);
}
