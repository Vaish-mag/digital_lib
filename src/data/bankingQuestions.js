// Banking (IBPS/SBI PO & Clerk-style) mock test.
// Original practice questions written to match the standard bank exam
// subject spread: Banking Awareness, Quantitative Aptitude, General
// Intelligence & Reasoning (including syllogism/inequality, common in
// banking exams), and English Language. Not a reproduction of any
// specific year's paper.

const bankingAwareness = [
  {
    q: 'What is the full form of NEFT?',
    options: ['National Electronic Funds Transfer', 'National Electronic Fund Transaction', 'National Exchange Funds Transfer', 'National Electronic Finance Transfer'],
    correct: 0,
  },
  {
    q: 'What is the full form of RTGS?',
    options: ['Real Time Gross Settlement', 'Real Time General Settlement', 'Rapid Transfer Gross Settlement', 'Real Time Gross Security'],
    correct: 0,
  },
  {
    q: 'What is the full form of IMPS?',
    options: ['Immediate Payment Service', 'Instant Money Payment System', 'Immediate Mobile Payment Service', 'Instant Payment Money Service'],
    correct: 0,
  },
  {
    q: 'What is the full form of UPI?',
    options: ['Unified Payments Interface', 'United Payment Interface', 'Universal Payment Interface', 'Unified Payment Index'],
    correct: 0,
  },
  {
    q: 'What is the full form of KYC?',
    options: ['Know Your Customer', 'Keep Your Cash', 'Know Your Credit', 'Keep Your Credentials'],
    correct: 0,
  },
  {
    q: 'What is the full form of NPA?',
    options: ['Non-Performing Asset', 'Non-Profit Account', 'Net Profit Asset', 'Non-Payment Account'],
    correct: 0,
  },
  {
    q: 'What is the full form of the IFSC code used in Indian banking?',
    options: ['Indian Financial System Code', 'Indian Finance Settlement Code', 'International Financial System Code', 'Indian Financial Security Code'],
    correct: 0,
  },
  {
    q: 'What is the full form of CRR?',
    options: ['Cash Reserve Ratio', 'Credit Reserve Ratio', 'Cash Reserve Rate', 'Capital Reserve Ratio'],
    correct: 0,
  },
  {
    q: 'What is the full form of SLR?',
    options: ['Statutory Liquidity Ratio', 'Standard Liquidity Rate', 'Statutory Lending Ratio', 'Standard Loan Ratio'],
    correct: 0,
  },
  {
    q: 'Which rate is defined as the rate at which the RBI lends short-term funds to commercial banks?',
    options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'CRR'],
    correct: 0,
  },
  {
    q: 'Which rate is defined as the rate at which commercial banks lend money to the RBI?',
    options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'SLR'],
    correct: 1,
  },
  {
    q: 'In which year were 14 major commercial banks in India nationalized?',
    options: ['1955', '1969', '1980', '1991'],
    correct: 1,
  },
  {
    q: 'In which year were 6 more banks nationalized in India (second phase)?',
    options: ['1969', '1975', '1980', '1985'],
    correct: 2,
  },
  {
    q: 'Which committee recommended banking sector reforms in India in the early 1990s?',
    options: ['Narasimham Committee', 'Chakravarty Committee', 'Rangarajan Committee', 'Tarapore Committee'],
    correct: 0,
  },
  {
    q: "Which is India's largest public sector bank by assets?",
    options: ['Punjab National Bank', 'Bank of Baroda', 'State Bank of India', 'Canara Bank'],
    correct: 2,
  },
  {
    q: 'The headquarters of Punjab National Bank is located in?',
    options: ['Mumbai', 'New Delhi', 'Chandigarh', 'Lucknow'],
    correct: 1,
  },
  {
    q: 'The headquarters of Bank of Baroda is located in?',
    options: ['Mumbai', 'Vadodara', 'Ahmedabad', 'Surat'],
    correct: 1,
  },
  {
    q: 'The headquarters of Canara Bank is located in?',
    options: ['Chennai', 'Bengaluru', 'Hyderabad', 'Mumbai'],
    correct: 1,
  },
  {
    q: "Which is India's oldest surviving public sector bank, tracing its origin to the Bank of Calcutta (1806)?",
    options: ['State Bank of India', 'Allahabad Bank', 'Bank of Baroda', 'Punjab National Bank'],
    correct: 0,
  },
  {
    q: 'A cheque that can be paid to anyone presenting it at the bank counter is called a?',
    options: ['Crossed Cheque', 'Bearer Cheque', 'Order Cheque', 'Post-dated Cheque'],
    correct: 1,
  },
  {
    q: 'A cheque with two parallel lines drawn across its face, which can only be deposited into a bank account, is called a?',
    options: ['Bearer Cheque', 'Crossed Cheque', 'Order Cheque', 'Stale Cheque'],
    correct: 1,
  },
  {
    q: 'A cheque that has not been presented for payment within its validity period is called a?',
    options: ['Crossed Cheque', 'Post-dated Cheque', 'Stale Cheque', 'Bearer Cheque'],
    correct: 2,
  },
  {
    q: 'A bank account meant for frequent transactions by businesses, usually with no interest, is called a?',
    options: ['Savings Account', 'Current Account', 'Fixed Deposit', 'Recurring Deposit'],
    correct: 1,
  },
  {
    q: 'An account in which a fixed sum is deposited every month for a fixed period is called a?',
    options: ['Savings Account', 'Current Account', 'Fixed Deposit', 'Recurring Deposit'],
    correct: 3,
  },
  {
    q: 'A deposit where a lump sum is deposited for a fixed period at a fixed interest rate is called a?',
    options: ['Savings Account', 'Current Account', 'Fixed Deposit', 'Recurring Deposit'],
    correct: 2,
  },
  {
    q: 'Pradhan Mantri Jan Dhan Yojana (PMJDY) primarily aims at?',
    options: ['Crop insurance', 'Financial inclusion', 'Girl child education', 'Rural employment'],
    correct: 1,
  },
  {
    q: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) provides?',
    options: ['Life insurance cover', 'Health insurance', 'Crop insurance', 'Vehicle insurance'],
    correct: 0,
  },
  {
    q: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY) provides?',
    options: ['Life insurance', 'Accidental insurance cover', 'Health insurance', 'Crop insurance'],
    correct: 1,
  },
  {
    q: 'The Atal Pension Yojana is primarily aimed at providing?',
    options: ['Health insurance', 'A pension to workers in the unorganized sector', 'Education loans', 'Housing loans'],
    correct: 1,
  },
  {
    q: 'Which regulatory body regulates insurance companies in India?',
    options: ['SEBI', 'RBI', 'IRDAI', 'PFRDA'],
    correct: 2,
  },
  {
    q: 'Which regulatory body regulates pension funds in India?',
    options: ['SEBI', 'RBI', 'IRDAI', 'PFRDA'],
    correct: 3,
  },
  {
    q: 'Which regulatory body regulates the securities market in India?',
    options: ['RBI', 'SEBI', 'IRDAI', 'PFRDA'],
    correct: 1,
  },
  {
    q: 'Who is the apex regulatory body for banks in India?',
    options: ['SEBI', 'RBI', 'IRDAI', 'Ministry of Finance'],
    correct: 1,
  },
  {
    q: 'The Basel norms are international banking regulations related to?',
    options: ['Tax collection', 'Bank capital adequacy and risk management', 'Currency exchange rates', 'Stock market trading'],
    correct: 1,
  },
  {
    q: 'A loan or advance on which interest or installment remains overdue for more than 90 days is classified as?',
    options: ['Standard Asset', 'Non-Performing Asset (NPA)', 'Secured Loan', 'Performing Asset'],
    correct: 1,
  },
  {
    q: 'Which documents are commonly used to prove the identity and address of a customer under KYC norms?',
    options: ['PAN Card / Aadhaar Card', 'Driving Licence only', 'Ration Card only', 'Voter ID only'],
    correct: 0,
  },
  {
    q: 'A negotiable instrument that is an unconditional written order to pay a certain sum of money is called a?',
    options: ['Promissory Note', 'Cheque', 'Bill of Exchange', 'Bond'],
    correct: 2,
  },
  {
    q: 'A written promise to pay a certain sum of money to a specified person is called a?',
    options: ['Promissory Note', 'Cheque', 'Bill of Exchange', 'Bond'],
    correct: 0,
  },
  {
    q: 'The minimum amount of cash that banks must keep with the RBI is known as?',
    options: ['SLR', 'CRR', 'Bank Rate', 'Repo Rate'],
    correct: 1,
  },
  {
    q: 'The percentage of deposits that banks must maintain in the form of liquid assets like cash, gold and government securities is known as?',
    options: ['CRR', 'SLR', 'Bank Rate', 'Repo Rate'],
    correct: 1,
  },
  {
    q: 'In which year were Regional Rural Banks (RRBs) established in India?',
    options: ['1969', '1975', '1980', '1991'],
    correct: 1,
  },
  {
    q: 'Which is the central bank of India?',
    options: ['State Bank of India', 'Reserve Bank of India', 'NABARD', 'SEBI'],
    correct: 1,
  },
  {
    q: 'In which city is the headquarters of the Reserve Bank of India located?',
    options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
    correct: 1,
  },
  {
    q: 'Which is the apex body regulating and financing agriculture and rural credit institutions in India?',
    options: ['NABARD', 'SIDBI', 'RBI', 'SEBI'],
    correct: 0,
  },
  {
    q: 'SIDBI stands for?',
    options: ['Small Industries Development Bank of India', 'State Industries Development Bank of India', 'Small Investment Development Bank of India', 'State Investment Development Bank of India'],
    correct: 0,
  },
  {
    q: 'The EXIM Bank of India primarily deals with financing?',
    options: ['Agriculture', 'Export-Import trade', 'Housing', 'Education'],
    correct: 1,
  },
  {
    q: "What is the full form of 'ATM'?",
    options: ['Automated Teller Machine', 'Automatic Transaction Machine', 'Automated Transfer Machine', 'Automatic Teller Mode'],
    correct: 0,
  },
  {
    q: "What is the full form of 'EMI'?",
    options: ['Equal Monthly Installment', 'Equated Monthly Installment', 'Extra Monthly Interest', 'Equal Money Investment'],
    correct: 1,
  },
  {
    q: 'Demonetisation of ₹500 and ₹1000 notes in India took place in which year?',
    options: ['2014', '2016', '2018', '2019'],
    correct: 1,
  },
  {
    q: 'Which new denomination note(s) were introduced in India after the 2016 demonetisation?',
    options: ['₹100 only', '₹2000 only', '₹500 (new design) only', 'Both ₹2000 and a new design ₹500'],
    correct: 3,
  },
].map((item) => ({ ...item, subject: 'Banking Awareness' }));

const quantitativeAptitude = [
  {
    q: 'What is 18% of 250?',
    options: ['40', '45', '50', '42'],
    correct: 1,
  },
  {
    q: 'What is 35% of 200?',
    options: ['60', '65', '70', '75'],
    correct: 2,
  },
  {
    q: 'A shopkeeper marks an item 20% above cost price and gives a discount of 10%. Find his profit percentage.',
    options: ['8%', '10%', '12%', '9%'],
    correct: 0,
  },
  {
    q: 'An article is sold at a profit of 20%. If the cost price is ₹250, find the selling price.',
    options: ['₹275', '₹300', '₹290', '₹270'],
    correct: 1,
  },
  {
    q: 'Find the simple interest on ₹8000 at 5% per annum for 4 years.',
    options: ['₹1200', '₹1600', '₹1400', '₹1800'],
    correct: 1,
  },
  {
    q: 'Find the compound interest on ₹4000 at 10% per annum for 2 years.',
    options: ['₹800', '₹820', '₹840', '₹810'],
    correct: 2,
  },
  {
    q: 'The average of 15, 25, 35 and 45 is?',
    options: ['25', '28', '30', '32'],
    correct: 2,
  },
  {
    q: 'The average weight of 5 students is 40 kg. If a new student weighing 46 kg joins, what is the new average?',
    options: ['40 kg', '41 kg', '42 kg', '43 kg'],
    correct: 1,
  },
  {
    q: 'Two numbers are in the ratio 5:7. If their sum is 72, find the smaller number.',
    options: ['28', '30', '32', '35'],
    correct: 1,
  },
  {
    q: "The ratio of ages of A and B is 4:5. If B's age is 25 years, what is A's age?",
    options: ['18', '20', '22', '24'],
    correct: 1,
  },
  {
    q: 'A and B can complete a work in 20 days and 30 days respectively. Working together, how many days will they take?',
    options: ['10', '12', '15', '18'],
    correct: 1,
  },
  {
    q: 'A alone can finish a job in 18 days, B alone in 9 days. Working together, how many days will they take?',
    options: ['5', '6', '7', '8'],
    correct: 1,
  },
  {
    q: 'A boat covers 45 km downstream in 3 hours. Find the speed of the boat downstream.',
    options: ['12 km/h', '15 km/h', '18 km/h', '20 km/h'],
    correct: 1,
  },
  {
    q: 'A train 100 m long crosses a pole in 10 seconds. Find its speed in m/s.',
    options: ['8 m/s', '10 m/s', '12 m/s', '15 m/s'],
    correct: 1,
  },
  {
    q: "If the ratio of the present ages of P and Q is 3:4 and the sum of their ages is 35 years, find Q's present age.",
    options: ['15', '18', '20', '22'],
    correct: 2,
  },
  {
    q: "A sum of money is divided among A, B and C in the ratio 2:3:5. If C's share is ₹2000, what is the total sum?",
    options: ['₹3000', '₹3500', '₹4000', '₹4500'],
    correct: 2,
  },
  {
    q: 'What is the value of 60% of 150?',
    options: ['80', '85', '90', '95'],
    correct: 2,
  },
  {
    q: 'What is 1/8 expressed as a percentage?',
    options: ['10%', '12.5%', '15%', '20%'],
    correct: 1,
  },
  {
    q: 'What is 2/5 expressed as a percentage?',
    options: ['20%', '30%', '40%', '50%'],
    correct: 2,
  },
  {
    q: 'The simple interest on a sum for 2 years at 5% per annum is ₹500. Find the principal.',
    options: ['₹4000', '₹5000', '₹6000', '₹4500'],
    correct: 1,
  },
  {
    q: 'If the principal is ₹2000 and the simple interest for 3 years is ₹300, find the rate of interest per annum.',
    options: ['4%', '5%', '6%', '7%'],
    correct: 1,
  },
  {
    q: 'What is the HCF of 15 and 25?',
    options: ['5', '10', '15', '3'],
    correct: 0,
  },
  {
    q: 'What is the LCM of 10 and 15?',
    options: ['20', '30', '45', '60'],
    correct: 1,
  },
  {
    q: 'What is the square of 15?',
    options: ['215', '225', '235', '245'],
    correct: 1,
  },
  {
    q: 'What is the square root of 196?',
    options: ['12', '13', '14', '15'],
    correct: 2,
  },
  {
    q: 'A sum becomes ₹1200 in 2 years and ₹1350 in 5 years at simple interest. Find the principal.',
    options: ['₹1000', '₹1050', '₹1100', '₹1150'],
    correct: 2,
  },
  {
    q: "The ratio of the ages of a father and his son is 7:2. If the son's age is 14 years, what is the father's age?",
    options: ['42', '45', '49', '56'],
    correct: 2,
  },
  {
    q: "A sum of ₹6000 is divided among X, Y and Z such that X gets twice as much as Y, and Y gets thrice as much as Z. Find Z's share.",
    options: ['₹500', '₹600', '₹700', '₹800'],
    correct: 1,
  },
  {
    q: 'A can do a piece of work in 15 days. B is 50% more efficient than A. In how many days can B alone complete the work?',
    options: ['8 days', '10 days', '12 days', '9 days'],
    correct: 1,
  },
  {
    q: 'Simplify: 45 ÷ 5 + 6 × 3',
    options: ['25', '27', '29', '23'],
    correct: 1,
  },
  {
    q: 'Simplify: (12 × 4) − (5 × 6)',
    options: ['16', '18', '20', '22'],
    correct: 1,
  },
  {
    q: 'What is the next number in the series: 4, 8, 16, 32, ___?',
    options: ['48', '56', '64', '60'],
    correct: 2,
  },
  {
    q: 'What is the next number in the series: 7, 14, 21, 28, ___?',
    options: ['32', '35', '38', '42'],
    correct: 1,
  },
  {
    q: 'What is the next number in the series: 1, 3, 6, 10, 15, ___?',
    options: ['18', '20', '21', '24'],
    correct: 2,
  },
  {
    q: "A man's income is ₹20,000 per month and his expenditure is ₹15,000. What percentage of his income does he save?",
    options: ['20%', '25%', '30%', '15%'],
    correct: 1,
  },
  {
    q: 'The marked price of an article is ₹500. A discount of 20% is given. Find the selling price.',
    options: ['₹380', '₹400', '₹420', '₹450'],
    correct: 1,
  },
  {
    q: "An article's selling price is ₹690 after a discount of 8% on the marked price. Find the marked price.",
    options: ['₹720', '₹740', '₹750', '₹760'],
    correct: 2,
  },
  {
    q: 'A sum of money invested at compound interest amounts to ₹1210 after 2 years and ₹1331 after 3 years. Find the rate of interest per annum.',
    options: ['8%', '9%', '10%', '11%'],
    correct: 2,
  },
  {
    q: 'Two pipes can fill a tank in 10 hours and 15 hours respectively. Working together, in how many hours will they fill the tank?',
    options: ['5 hours', '6 hours', '7 hours', '8 hours'],
    correct: 1,
  },
  {
    q: 'A pipe can fill a tank in 12 hours. Due to a leak, it takes 16 hours to fill. In how many hours can the leak alone empty the full tank?',
    options: ['36 hours', '40 hours', '48 hours', '44 hours'],
    correct: 2,
  },
  {
    q: 'A can run 100 m in 12 seconds and B can run the same distance in 15 seconds. By how many meters does A beat B?',
    options: ['15 m', '18 m', '20 m', '25 m'],
    correct: 2,
  },
  {
    q: 'The average of three consecutive even numbers is 14. Find the largest number.',
    options: ['14', '16', '18', '12'],
    correct: 1,
  },
  {
    q: 'The average of three consecutive odd numbers is 15. Find the smallest number.',
    options: ['11', '13', '15', '17'],
    correct: 1,
  },
  {
    q: 'If the cost of 5 pens is ₹75, what is the cost of 8 pens?',
    options: ['₹100', '₹110', '₹120', '₹130'],
    correct: 2,
  },
  {
    q: 'If the cost of 7 notebooks is ₹210, what is the cost of 12 notebooks?',
    options: ['₹320', '₹350', '₹360', '₹380'],
    correct: 2,
  },
  {
    q: 'A sum of ₹15000 is divided between two people such that one gets 60% and the other gets the rest. Find the smaller share.',
    options: ['₹5000', '₹6000', '₹7000', '₹4000'],
    correct: 1,
  },
  {
    q: 'What is 0.75 expressed as a fraction in simplest form?',
    options: ['1/2', '2/3', '3/4', '4/5'],
    correct: 2,
  },
  {
    q: 'What is 0.6 expressed as a fraction in simplest form?',
    options: ['1/2', '3/5', '2/3', '5/6'],
    correct: 1,
  },
  {
    q: "A man invests ₹10,000 at 12% simple interest per annum. Find the interest earned after 1 year 6 months (1.5 years).",
    options: ['₹1500', '₹1800', '₹2000', '₹1600'],
    correct: 1,
  },
  {
    q: 'A sum of ₹2500 amounts to ₹2800 in 2 years at simple interest. Find the rate of interest per annum.',
    options: ['5%', '6%', '7%', '8%'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'Quantitative Aptitude' }));

const reasoning = [
  {
    q: 'Statement: All cats are animals. Some animals are dogs. Conclusion: Some cats are dogs. Is the conclusion valid based on the statements?',
    options: ['Valid', 'Invalid', 'Cannot be determined', 'Partially valid'],
    correct: 1,
  },
  {
    q: 'Statement: All pens are pencils. All pencils are erasers. Conclusion: All pens are erasers. Is the conclusion valid?',
    options: ['Valid', 'Invalid', 'Cannot be determined', 'None of these'],
    correct: 0,
  },
  {
    q: 'Statement: Some books are pens. All pens are tables. Conclusion: Some books are tables. Is the conclusion valid?',
    options: ['Valid', 'Invalid', 'Cannot be determined', 'None of these'],
    correct: 0,
  },
  {
    q: "If 'P > Q' and 'Q > R', what is the relationship between P and R?",
    options: ['P > R', 'P < R', 'P = R', 'Cannot be determined'],
    correct: 0,
  },
  {
    q: "If 'A ≥ B' and 'B > C', what is the relationship between A and C?",
    options: ['A > C', 'A < C', 'A = C', 'Cannot be determined'],
    correct: 0,
  },
  {
    q: "If 'X < Y' and 'Y = Z', what is the relationship between X and Z?",
    options: ['X > Z', 'X < Z', 'X = Z', 'Cannot be determined'],
    correct: 1,
  },
  {
    q: 'Find the odd one out:',
    options: ['Cow', 'Goat', 'Sheep', 'Tiger'],
    correct: 3,
  },
  {
    q: 'Find the odd one out:',
    options: ['Delhi', 'Mumbai', 'Chennai', 'Asia'],
    correct: 3,
  },
  {
    q: 'Find the odd one out:',
    options: ['Circle', 'Square', 'Cube', 'Triangle'],
    correct: 2,
  },
  {
    q: 'Complete the analogy: Fish is to Water as Bird is to?',
    options: ['Nest', 'Sky', 'Tree', 'Cage'],
    correct: 1,
  },
  {
    q: 'Complete the analogy: Teacher is to Student as Doctor is to?',
    options: ['Hospital', 'Patient', 'Medicine', 'Nurse'],
    correct: 1,
  },
  {
    q: 'Complete the analogy: Sculptor is to Statue as Author is to?',
    options: ['Pen', 'Book', 'Library', 'Paper'],
    correct: 1,
  },
  {
    q: 'Complete the analogy: Petrol is to Car as Food is to?',
    options: ['Plate', 'Human', 'Kitchen', 'Hunger'],
    correct: 1,
  },
  {
    q: 'What comes next: C, F, I, L, ___?',
    options: ['M', 'N', 'O', 'P'],
    correct: 2,
  },
  {
    q: 'What comes next: 10, 9, 7, 4, ___?',
    options: ['0', '1', '2', '-1'],
    correct: 0,
  },
  {
    q: "In a code, 'FLOWER' is written as 'EKNVDQ'. How is 'GARDEN' written in that code?",
    options: ['FZQCDM', 'FZQDCM', 'EZQCDM', 'FZPCDM'],
    correct: 0,
  },
  {
    q: "If 'A' = 26, 'B' = 25, 'C' = 24 and so on (reverse numbering), what number represents 'Z'?",
    options: ['1', '0', '2', '26'],
    correct: 0,
  },
  {
    q: "Pointing to a girl, a man said, 'Her father is my father's only son.' How is the girl related to the man?",
    options: ['Daughter', 'Sister', 'Niece', 'Cousin'],
    correct: 0,
  },
  {
    q: 'A is the son of B. C is the father of B. How is C related to A?',
    options: ['Father', 'Grandfather', 'Uncle', 'Brother'],
    correct: 1,
  },
  {
    q: 'P is the mother of Q. Q is the sister of R. How is P related to R?',
    options: ['Mother', 'Aunt', 'Grandmother', 'Sister'],
    correct: 0,
  },
  {
    q: 'A man walks 8 km South, then turns East and walks 6 km. How far is he from the starting point?',
    options: ['10 km', '12 km', '14 km', '8 km'],
    correct: 0,
  },
  {
    q: 'A man walks 3 km North, then 4 km East. How far is he from the starting point?',
    options: ['5 km', '6 km', '7 km', '4 km'],
    correct: 0,
  },
  {
    q: 'A man faces East. He turns 90° clockwise and then 90° clockwise again. Which direction is he facing now?',
    options: ['East', 'West', 'North', 'South'],
    correct: 1,
  },
  {
    q: 'A man faces West. He turns 180°. Which direction is he facing now?',
    options: ['North', 'South', 'East', 'West'],
    correct: 2,
  },
  {
    q: 'Which number should replace the question mark: 6, 11, 21, 41, ?',
    options: ['71', '81', '91', '61'],
    correct: 1,
  },
  {
    q: 'Which number should replace the question mark: 2, 3, 5, 8, 13, ?',
    options: ['18', '20', '21', '22'],
    correct: 2,
  },
  {
    q: 'Find the missing letter: B, E, H, K, ___?',
    options: ['L', 'M', 'N', 'O'],
    correct: 2,
  },
  {
    q: 'Find the missing letter: M, K, I, G, ___?',
    options: ['D', 'E', 'F', 'C'],
    correct: 1,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Rose', 'Lily', 'Lotus', 'Mango'],
    correct: 3,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Hockey', 'Cricket', 'Football', 'Violin'],
    correct: 3,
  },
  {
    q: "If 'SUN' is coded as 'TVO', how is 'MOON' coded?",
    options: ['NPPO', 'NPOP', 'MPPO', 'NOPP'],
    correct: 0,
  },
  {
    q: "If 'BOOK' is coded as 'CPPL', how is 'DESK' coded?",
    options: ['EFTL', 'EFLT', 'DFTL', 'EFTK'],
    correct: 0,
  },
  {
    q: 'Ramesh is older than Suresh. Suresh is older than Mahesh. Mahesh is older than Naresh. Who is the youngest?',
    options: ['Ramesh', 'Suresh', 'Mahesh', 'Naresh'],
    correct: 3,
  },
  {
    q: 'In a row of 20 students, Anil is 8th from the left. What is his position from the right?',
    options: ['12th', '13th', '14th', '11th'],
    correct: 1,
  },
  {
    q: 'In a class of 30 students, Sita ranks 10th from the top. What is her rank from the bottom?',
    options: ['19th', '20th', '21st', '22nd'],
    correct: 2,
  },
  {
    q: 'Which word does NOT belong with the others?',
    options: ['Metre', 'Kilometre', 'Centimetre', 'Kilogram'],
    correct: 3,
  },
  {
    q: 'Which word does NOT belong with the others?',
    options: ['January', 'March', 'Monday', 'July'],
    correct: 2,
  },
  {
    q: 'Complete the series: 100, 50, 25, 12.5, ___?',
    options: ['6.25', '5', '7.5', '6'],
    correct: 0,
  },
  {
    q: 'Complete the series: 1, 8, 27, 64, ___?',
    options: ['100', '125', '144', '121'],
    correct: 1,
  },
  {
    q: "If 'DOG' is coded as '456' and 'CAT' is coded as '123' (same letter-number mapping), what would 'GOD' be coded as?",
    options: ['654', '645', '564', '546'],
    correct: 0,
  },
  {
    q: "Pointing to a man, a woman said, 'He is the brother of my husband's sister.' How is the man related to the woman?",
    options: ['Husband', 'Brother-in-law', 'Son', 'Father'],
    correct: 1,
  },
  {
    q: "A is B's sister. C is B's mother. D is C's father. How is A related to D?",
    options: ['Granddaughter', 'Daughter', 'Niece', 'Sister'],
    correct: 0,
  },
  {
    q: 'Which number should replace the question mark: 9, 16, 25, 36, ?',
    options: ['42', '45', '47', '49'],
    correct: 3,
  },
  {
    q: 'Which number should replace the question mark: 2, 4, 8, 16, 32, ?',
    options: ['48', '56', '64', '60'],
    correct: 2,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Knife', 'Fork', 'Spoon', 'Plate'],
    correct: 3,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Pigeon', 'Sparrow', 'Bat', 'Crow'],
    correct: 2,
  },
  {
    q: 'A man faces North. He turns 45° clockwise. Which direction is he now facing?',
    options: ['North-East', 'North-West', 'South-East', 'South-West'],
    correct: 0,
  },
  {
    q: 'A man faces South-West. He turns 180°. Which direction is he facing now?',
    options: ['North-East', 'North-West', 'South-East', 'South-West'],
    correct: 0,
  },
  {
    q: 'Complete the series: Z, W, T, Q, ___?',
    options: ['M', 'N', 'O', 'P'],
    correct: 1,
  },
  {
    q: 'Complete the series: AB, DE, GH, JK, ___?',
    options: ['LM', 'MN', 'NO', 'LN'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'General Intelligence & Reasoning' }));

const englishLanguage = [
  {
    q: "Choose the synonym of 'Abundant'.",
    options: ['Scarce', 'Plentiful', 'Rare', 'Limited'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Diligent'.",
    options: ['Lazy', 'Hardworking', 'Careless', 'Slow'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Candid'.",
    options: ['Dishonest', 'Frank', 'Secretive', 'Shy'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Benevolent'.",
    options: ['Cruel', 'Kind', 'Harsh', 'Selfish'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Meticulous'.",
    options: ['Careless', 'Careful', 'Hasty', 'Rough'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Reluctant'.",
    options: ['Willing', 'Unwilling', 'Eager', 'Happy'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Tedious'.",
    options: ['Interesting', 'Boring', 'Exciting', 'Short'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Vivid'.",
    options: ['Dull', 'Bright', 'Clear and striking', 'Pale'],
    correct: 2,
  },
  {
    q: "Choose the synonym of 'Prudent'.",
    options: ['Careless', 'Wise', 'Foolish', 'Reckless'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Hostile'.",
    options: ['Friendly', 'Unfriendly', 'Kind', 'Warm'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Abundant'.",
    options: ['Plentiful', 'Scarce', 'Ample', 'Rich'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Diligent'.",
    options: ['Hardworking', 'Lazy', 'Active', 'Keen'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Candid'.",
    options: ['Frank', 'Secretive', 'Honest', 'Open'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Benevolent'.",
    options: ['Kind', 'Cruel', 'Generous', 'Caring'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Prudent'.",
    options: ['Wise', 'Careless', 'Sensible', 'Thoughtful'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Hostile'.",
    options: ['Unfriendly', 'Friendly', 'Aggressive', 'Opposed'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Vivid'.",
    options: ['Bright', 'Dull', 'Clear', 'Lively'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Reluctant'.",
    options: ['Unwilling', 'Willing', 'Hesitant', 'Doubtful'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Tedious'.",
    options: ['Boring', 'Interesting', 'Dull', 'Monotonous'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Meticulous'.",
    options: ['Careful', 'Careless', 'Precise', 'Thorough'],
    correct: 1,
  },
  {
    q: 'One who works for free, without pay, is called a?',
    options: ['Volunteer', 'Employee', 'Trainee', 'Apprentice'],
    correct: 0,
  },
  {
    q: 'A person who is new to a profession or activity is called a?',
    options: ['Veteran', 'Novice', 'Expert', 'Specialist'],
    correct: 1,
  },
  {
    q: 'A thing that cannot be seen is called?',
    options: ['Invisible', 'Visible', 'Transparent', 'Opaque'],
    correct: 0,
  },
  {
    q: 'A person who speaks many languages is called a?',
    options: ['Linguist', 'Polyglot', 'Translator', 'Interpreter'],
    correct: 1,
  },
  {
    q: 'A word that is opposite in meaning to another word is called a/an?',
    options: ['Synonym', 'Antonym', 'Homonym', 'Acronym'],
    correct: 1,
  },
  {
    q: "A short poem expressing the writer's personal feelings is called a?",
    options: ['Epic', 'Lyric', 'Ballad', 'Sonnet'],
    correct: 1,
  },
  {
    q: 'A person who designs buildings is called a/an?',
    options: ['Architect', 'Engineer', 'Contractor', 'Mason'],
    correct: 0,
  },
  {
    q: 'A place where animals are kept for public viewing is called a?',
    options: ['Sanctuary', 'Zoo', 'Reserve', 'Park'],
    correct: 1,
  },
  {
    q: 'A person who repairs or installs electrical wiring is called a/an?',
    options: ['Plumber', 'Electrician', 'Mechanic', 'Carpenter'],
    correct: 1,
  },
  {
    q: 'One who studies the past through excavation of sites and artifacts is called a/an?',
    options: ['Historian', 'Archaeologist', 'Anthropologist', 'Geologist'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: By the time we reached the station, the train ___.',
    options: ['left', 'had left', 'has left', 'leaves'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: If I ___ rich, I would travel the world.',
    options: ['am', 'was', 'were', 'be'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: She ___ in this city since 2010.',
    options: ['lives', 'is living', 'has been living', 'lived'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: Each of the students ___ given a certificate.',
    options: ['were', 'are', 'was', 'be'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: Either Ram or his friends ___ coming to the party.',
    options: ['is', 'are', 'was', 'be'],
    correct: 1,
  },
  {
    q: 'Choose the correct preposition: The train arrived ___ time.',
    options: ['in', 'on', 'at', 'with'],
    correct: 1,
  },
  {
    q: 'Choose the correct preposition: She is afraid ___ dogs.',
    options: ['from', 'of', 'with', 'about'],
    correct: 1,
  },
  {
    q: "Choose the correct option (active to passive): 'She writes a letter.' becomes?",
    options: ['A letter is written by her.', 'A letter was written by her.', 'A letter writes by her.', 'A letter is being written by her.'],
    correct: 0,
  },
  {
    q: "Choose the correct option (active to passive): 'He is reading a book.' becomes?",
    options: ['A book is read by him.', 'A book is being read by him.', 'A book was read by him.', 'A book reads by him.'],
    correct: 1,
  },
  {
    q: 'Spot the correctly spelled word.',
    options: ['Recieve', 'Receive', 'Receve', 'Receeve'],
    correct: 1,
  },
  {
    q: 'Spot the correctly spelled word.',
    options: ['Seperate', 'Separate', 'Separete', 'Saparate'],
    correct: 1,
  },
  {
    q: 'Spot the correctly spelled word.',
    options: ['Occassion', 'Ocasion', 'Occasion', 'Ocassion'],
    correct: 2,
  },
  {
    q: 'Spot the correctly spelled word.',
    options: ['Neccessary', 'Necessary', 'Necesary', 'Neccesary'],
    correct: 1,
  },
  {
    q: 'Spot the correctly spelled word.',
    options: ['Definately', 'Definetly', 'Definitely', 'Definitly'],
    correct: 2,
  },
  {
    q: "What does the idiom 'to beat around the bush' mean?",
    options: ['To speak directly', 'To avoid talking about the main topic', 'To argue loudly', 'To work in a garden'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to call it a day' mean?",
    options: ['To start work', 'To stop working for the day', 'To plan a schedule', 'To celebrate a holiday'],
    correct: 1,
  },
  {
    q: "What does the idiom 'under the weather' mean?",
    options: ['Feeling unwell', 'Feeling happy', 'In a hurry', 'Very busy'],
    correct: 0,
  },
  {
    q: "What does the idiom 'to keep one's fingers crossed' mean?",
    options: ['To hope for a good outcome', 'To be angry', 'To make a promise', 'To refuse something'],
    correct: 0,
  },
  {
    q: "What does the idiom 'to hit the nail on the head' mean?",
    options: ['To make a mistake', 'To say something exactly right', 'To work with tools', 'To cause damage'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to be on the same page' mean?",
    options: ['To read the same book', 'To have the same understanding or agreement', 'To sit together', 'To write a letter'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'English Language' }));

export const bankingQuestions = [
  ...bankingAwareness,
  ...quantitativeAptitude,
  ...reasoning,
  ...englishLanguage,
];
