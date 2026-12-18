// SSC (CGL/CHSL-style) Tier I mock test.
// Original practice questions written to match the standard SSC subject
// spread: General Awareness, Quantitative Aptitude, General Intelligence &
// Reasoning, and English Language. Not a reproduction of any specific year's paper.

const generalAwareness = [
  {
    q: 'Which is the capital of Australia?',
    options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
    correct: 1,
  },
  {
    q: 'Which is the capital of Japan?',
    options: ['Osaka', 'Kyoto', 'Tokyo', 'Yokohama'],
    correct: 2,
  },
  {
    q: 'Which is the national currency of Japan?',
    options: ['Yuan', 'Won', 'Yen', 'Ringgit'],
    correct: 2,
  },
  {
    q: "The 'Nobel Prize' is awarded annually in memory of?",
    options: ['Alfred Nobel', 'Thomas Edison', 'Isaac Newton', 'Marie Curie'],
    correct: 0,
  },
  {
    q: "Who is the author of the book 'Wings of Fire'?",
    options: ['Rabindranath Tagore', 'A.P.J. Abdul Kalam', 'R.K. Narayan', 'Chetan Bhagat'],
    correct: 1,
  },
  {
    q: 'The headquarters of the International Cricket Council (ICC) is located in?',
    options: ['London', 'Dubai', 'Mumbai', 'Singapore'],
    correct: 1,
  },
  {
    q: "Which Indian city is known as the 'Pink City'?",
    options: ['Udaipur', 'Jodhpur', 'Jaipur', 'Bikaner'],
    correct: 2,
  },
  {
    q: "Which Indian city is known as the 'Silicon Valley of India'?",
    options: ['Hyderabad', 'Bengaluru', 'Chennai', 'Pune'],
    correct: 1,
  },
  {
    q: "The Bharat Ratna is India's highest?",
    options: ['Military honour', 'Civilian award', 'Sports award', 'Literary award'],
    correct: 1,
  },
  {
    q: 'The Arjuna Award is given for outstanding performance in?',
    options: ['Sports', 'Films', 'Science', 'Agriculture'],
    correct: 0,
  },
  {
    q: 'The Khel Ratna award (now Major Dhyan Chand Khel Ratna) is India\'s highest award in the field of?',
    options: ['Literature', 'Cinema', 'Sports', 'Science'],
    correct: 2,
  },
  {
    q: 'Which gas do plants absorb from the atmosphere during photosynthesis?',
    options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
    correct: 1,
  },
  {
    q: 'Which part of the plant conducts photosynthesis?',
    options: ['Root', 'Stem', 'Leaf', 'Flower'],
    correct: 2,
  },
  {
    q: 'The human heart has how many chambers?',
    options: ['2', '3', '4', '5'],
    correct: 2,
  },
  {
    q: 'What is the normal body temperature of a healthy human in Fahrenheit?',
    options: ['95°F', '98.6°F', '101°F', '90°F'],
    correct: 1,
  },
  {
    q: 'Which is the largest organ of the human body?',
    options: ['Liver', 'Skin', 'Lungs', 'Brain'],
    correct: 1,
  },
  {
    q: 'Which vitamin deficiency causes night blindness?',
    options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'],
    correct: 0,
  },
  {
    q: 'Which vitamin deficiency causes scurvy?',
    options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
    correct: 2,
  },
  {
    q: "'CPU' in computer terminology stands for?",
    options: ['Central Processing Unit', 'Central Program Unit', 'Computer Processing Unit', 'Central Processor Utility'],
    correct: 0,
  },
  {
    q: "'RAM' in computers stands for?",
    options: ['Read Access Memory', 'Random Access Memory', 'Rapid Access Memory', 'Read Allocation Memory'],
    correct: 1,
  },
  {
    q: 'Which company developed the Windows operating system?',
    options: ['Apple', 'Microsoft', 'Google', 'IBM'],
    correct: 1,
  },
  {
    q: "'WWW' stands for?",
    options: ['World Wide Web', 'World Web Wide', 'Wide World Web', 'World Wide Work'],
    correct: 0,
  },
  {
    q: 'Who is credited with inventing the telephone?',
    options: ['Thomas Edison', 'Alexander Graham Bell', 'Nikola Tesla', 'James Watt'],
    correct: 1,
  },
  {
    q: 'Who invented the practical incandescent light bulb?',
    options: ['Thomas Edison', 'Alexander Graham Bell', 'Michael Faraday', 'James Watt'],
    correct: 0,
  },
  {
    q: 'Which Indian state is the largest producer of rice?',
    options: ['Punjab', 'West Bengal', 'Uttar Pradesh', 'Haryana'],
    correct: 1,
  },
  {
    q: 'Which Indian state is the largest producer of wheat?',
    options: ['Punjab', 'Uttar Pradesh', 'Haryana', 'Madhya Pradesh'],
    correct: 1,
  },
  {
    q: 'Which is the smallest country in the world by area?',
    options: ['Monaco', 'San Marino', 'Vatican City', 'Liechtenstein'],
    correct: 2,
  },
  {
    q: 'Which is the largest country in the world by area?',
    options: ['Canada', 'USA', 'China', 'Russia'],
    correct: 3,
  },
  {
    q: 'The Great Barrier Reef is located near which country?',
    options: ['Brazil', 'Australia', 'South Africa', 'Indonesia'],
    correct: 1,
  },
  {
    q: 'The currency of the United Kingdom is?',
    options: ['Euro', 'Dollar', 'Pound Sterling', 'Franc'],
    correct: 2,
  },
  {
    q: 'The Statue of Liberty is located in which country?',
    options: ['France', 'United Kingdom', 'USA', 'Canada'],
    correct: 2,
  },
  {
    q: 'Which Indian state has the city of Amaravati as its capital?',
    options: ['Telangana', 'Andhra Pradesh', 'Odisha', 'Karnataka'],
    correct: 1,
  },
  {
    q: 'Which is the capital of Telangana?',
    options: ['Warangal', 'Hyderabad', 'Vijayawada', 'Secunderabad'],
    correct: 1,
  },
  {
    q: 'Which is the capital of Karnataka?',
    options: ['Mysuru', 'Bengaluru', 'Mangaluru', 'Hubballi'],
    correct: 1,
  },
  {
    q: 'Which is the capital of Kerala?',
    options: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Kannur'],
    correct: 1,
  },
  {
    q: 'Which is the capital of Madhya Pradesh?',
    options: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur'],
    correct: 1,
  },
  {
    q: "India's first satellite, Aryabhata, was launched with the help of which country?",
    options: ['USA', 'USSR (Russia)', 'France', 'Japan'],
    correct: 1,
  },
  {
    q: "The 'Param' series of supercomputers was developed by which Indian organization?",
    options: ['ISRO', 'C-DAC', 'DRDO', 'BARC'],
    correct: 1,
  },
  {
    q: 'BARC stands for?',
    options: ['Bhabha Atomic Research Centre', 'Bose Atomic Research Council', 'Bharat Advanced Research Centre', 'Bhabha Advanced Research Council'],
    correct: 0,
  },
  {
    q: 'The headquarters of the Reserve Bank of India is located in?',
    options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
    correct: 1,
  },
  {
    q: 'The headquarters of the State Bank of India is located in?',
    options: ['New Delhi', 'Mumbai', 'Kolkata', 'Bengaluru'],
    correct: 1,
  },
  {
    q: 'Which is the oldest stock exchange in India?',
    options: ['National Stock Exchange (NSE)', 'Bombay Stock Exchange (BSE)', 'Calcutta Stock Exchange', 'Delhi Stock Exchange'],
    correct: 1,
  },
  {
    q: 'The Sun rises in the?',
    options: ['North', 'South', 'East', 'West'],
    correct: 2,
  },
  {
    q: "Which planet is known as the 'Red Planet'?",
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correct: 1,
  },
  {
    q: 'Which is the largest planet in the Solar System?',
    options: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    correct: 2,
  },
  {
    q: 'Which is the smallest planet in the Solar System?',
    options: ['Mars', 'Mercury', 'Venus', 'Pluto'],
    correct: 1,
  },
  {
    q: 'Which is the closest planet to the Sun?',
    options: ['Venus', 'Earth', 'Mercury', 'Mars'],
    correct: 2,
  },
  {
    q: 'International Yoga Day is observed on?',
    options: ['21 June', '5 June', '14 November', '8 March'],
    correct: 0,
  },
  {
    q: "International Women's Day is observed on?",
    options: ['8 March', '21 June', '5 June', '1 May'],
    correct: 0,
  },
  {
    q: 'International Labour Day is observed on?',
    options: ['1 May', '8 March', '21 June', '2 October'],
    correct: 0,
  },
].map((item) => ({ ...item, subject: 'General Awareness' }));

const quantitativeAptitude = [
  {
    q: 'What is 15% of 200?',
    options: ['20', '30', '25', '35'],
    correct: 1,
  },
  {
    q: 'What is 25% of 480?',
    options: ['100', '120', '110', '130'],
    correct: 1,
  },
  {
    q: 'If the cost price of an item is ₹400 and it is sold for ₹500, what is the profit percentage?',
    options: ['20%', '25%', '15%', '30%'],
    correct: 1,
  },
  {
    q: 'A shopkeeper sells an item for ₹360 at a loss of 10%. What is the cost price?',
    options: ['₹400', '₹380', '₹396', '₹420'],
    correct: 0,
  },
  {
    q: 'Find the simple interest on ₹5000 at 8% per annum for 2 years.',
    options: ['₹700', '₹800', '₹750', '₹900'],
    correct: 1,
  },
  {
    q: 'Find the simple interest on ₹10000 at 6% per annum for 3 years.',
    options: ['₹1500', '₹1800', '₹2000', '₹1600'],
    correct: 1,
  },
  {
    q: 'The average of 10, 20, 30, 40 and 50 is?',
    options: ['25', '30', '35', '40'],
    correct: 1,
  },
  {
    q: 'The average of the first five natural numbers is?',
    options: ['2', '2.5', '3', '3.5'],
    correct: 2,
  },
  {
    q: 'The ratio of 20 to 25 in simplest form is?',
    options: ['4:5', '5:4', '2:3', '3:2'],
    correct: 0,
  },
  {
    q: 'If A : B = 3 : 4 and B : C = 4 : 5, then A : B : C is?',
    options: ['3:4:5', '4:5:3', '3:5:4', '5:4:3'],
    correct: 0,
  },
  {
    q: 'A can complete a work in 10 days and B can complete it in 15 days. Working together, in how many days will they complete the work?',
    options: ['6 days', '5 days', '8 days', '12 days'],
    correct: 0,
  },
  {
    q: 'A can do a piece of work in 12 days and B in 24 days. Working together, how many days will they take?',
    options: ['6 days', '8 days', '10 days', '9 days'],
    correct: 1,
  },
  {
    q: 'A car travels 60 km in 1.5 hours. What is its speed in km/h?',
    options: ['30 km/h', '40 km/h', '45 km/h', '50 km/h'],
    correct: 1,
  },
  {
    q: 'A train covers 300 km in 5 hours. Its speed is?',
    options: ['50 km/h', '60 km/h', '55 km/h', '65 km/h'],
    correct: 1,
  },
  {
    q: 'What is the HCF of 12 and 18?',
    options: ['6', '4', '3', '9'],
    correct: 0,
  },
  {
    q: 'What is the LCM of 4 and 6?',
    options: ['10', '12', '24', '8'],
    correct: 1,
  },
  {
    q: 'What is the HCF of 24 and 36?',
    options: ['12', '6', '8', '18'],
    correct: 0,
  },
  {
    q: 'What is the LCM of 8 and 12?',
    options: ['16', '24', '48', '36'],
    correct: 1,
  },
  {
    q: 'Simplify: 25 + 15 × 2',
    options: ['80', '55', '50', '65'],
    correct: 1,
  },
  {
    q: 'Simplify: (18 ÷ 3) + (4 × 2)',
    options: ['12', '14', '10', '16'],
    correct: 1,
  },
  {
    q: 'What is the square root of 144?',
    options: ['10', '11', '12', '13'],
    correct: 2,
  },
  {
    q: 'What is the square root of 169?',
    options: ['12', '13', '14', '15'],
    correct: 1,
  },
  {
    q: 'What is 7² (7 squared)?',
    options: ['42', '49', '56', '36'],
    correct: 1,
  },
  {
    q: 'What is 12²?',
    options: ['122', '144', '124', '134'],
    correct: 1,
  },
  {
    q: 'If 40% of a number is 80, what is the number?',
    options: ['180', '200', '220', '160'],
    correct: 1,
  },
  {
    q: 'If 20% of a number is 50, what is the number?',
    options: ['200', '250', '300', '150'],
    correct: 1,
  },
  {
    q: 'A sum of money becomes double in 5 years at simple interest. What is the rate of interest per annum?',
    options: ['15%', '20%', '25%', '10%'],
    correct: 1,
  },
  {
    q: 'A sum doubles itself in 10 years at simple interest. What is the rate of interest?',
    options: ['8%', '10%', '12%', '15%'],
    correct: 1,
  },
  {
    q: 'If the perimeter of a square is 40 cm, what is the length of each side?',
    options: ['8 cm', '10 cm', '12 cm', '9 cm'],
    correct: 1,
  },
  {
    q: 'If the side of a square is 7 cm, what is its area?',
    options: ['14 sq cm', '49 sq cm', '28 sq cm', '56 sq cm'],
    correct: 1,
  },
  {
    q: 'The area of a rectangle with length 10 cm and breadth 5 cm is?',
    options: ['15 sq cm', '50 sq cm', '25 sq cm', '30 sq cm'],
    correct: 1,
  },
  {
    q: 'The perimeter of a rectangle with length 8 cm and breadth 5 cm is?',
    options: ['26 cm', '13 cm', '40 cm', '20 cm'],
    correct: 0,
  },
  {
    q: 'What is the next number in the series: 2, 4, 6, 8, ___?',
    options: ['9', '10', '12', '11'],
    correct: 1,
  },
  {
    q: 'What is the next number in the series: 5, 10, 15, 20, ___?',
    options: ['22', '24', '25', '30'],
    correct: 2,
  },
  {
    q: 'What is the next number in the series: 1, 4, 9, 16, ___?',
    options: ['20', '25', '24', '22'],
    correct: 1,
  },
  {
    q: 'What is the next number in the series: 3, 6, 12, 24, ___?',
    options: ['36', '48', '42', '30'],
    correct: 1,
  },
  {
    q: 'A man buys an article for ₹250 and sells it for ₹300. Find his profit percentage.',
    options: ['15%', '20%', '25%', '18%'],
    correct: 1,
  },
  {
    q: 'A man buys an article for ₹600 and sells it at a loss of ₹60. Find his loss percentage.',
    options: ['8%', '10%', '12%', '6%'],
    correct: 1,
  },
  {
    q: 'What is 3/4 expressed as a percentage?',
    options: ['70%', '75%', '80%', '65%'],
    correct: 1,
  },
  {
    q: 'What is 1/5 expressed as a percentage?',
    options: ['15%', '20%', '25%', '10%'],
    correct: 1,
  },
  {
    q: 'The compound interest on ₹2000 at 10% per annum for 2 years is?',
    options: ['₹400', '₹420', '₹440', '₹410'],
    correct: 1,
  },
  {
    q: 'The compound interest on ₹1000 at 10% per annum for 2 years is?',
    options: ['₹200', '₹210', '₹220', '₹190'],
    correct: 1,
  },
  {
    q: 'If the ratio of boys to girls in a class is 3:2 and there are 15 boys, how many girls are there?',
    options: ['8', '10', '12', '9'],
    correct: 1,
  },
  {
    q: 'Two numbers are in the ratio 4:5. If their sum is 90, what are the numbers?',
    options: ['36 and 54', '40 and 50', '45 and 45', '30 and 60'],
    correct: 1,
  },
  {
    q: "A sum of ₹1200 is divided between A and B in the ratio 2:3. What is B's share?",
    options: ['₹480', '₹600', '₹720', '₹400'],
    correct: 2,
  },
  {
    q: 'If 5 workers can build a wall in 12 days, how many days will 10 workers take to build the same wall (assuming the same work rate)?',
    options: ['4 days', '6 days', '8 days', '10 days'],
    correct: 1,
  },
  {
    q: 'If 8 men can complete a task in 15 days, how many men are needed to complete it in 10 days?',
    options: ['10', '12', '14', '16'],
    correct: 1,
  },
  {
    q: 'A sum of money at simple interest amounts to ₹1200 in 2 years and ₹1400 in 4 years. What is the principal?',
    options: ['₹900', '₹1000', '₹1100', '₹800'],
    correct: 1,
  },
  {
    q: 'What is the value of 0.25 × 400?',
    options: ['90', '95', '100', '105'],
    correct: 2,
  },
  {
    q: 'What is the value of 0.1 × 0.1?',
    options: ['1', '0.1', '0.01', '0.001'],
    correct: 2,
  },
].map((item) => ({ ...item, subject: 'Quantitative Aptitude' }));

const reasoning = [
  {
    q: 'Find the odd one out:',
    options: ['Apple', 'Banana', 'Carrot', 'Mango'],
    correct: 2,
  },
  {
    q: 'Find the odd one out:',
    options: ['Dog', 'Cat', 'Lion', 'Rose'],
    correct: 3,
  },
  {
    q: 'Find the odd one out:',
    options: ['Triangle', 'Square', 'Circle', 'Table'],
    correct: 3,
  },
  {
    q: 'Find the odd one out:',
    options: ['2', '4', '6', '9'],
    correct: 3,
  },
  {
    q: 'Find the odd one out:',
    options: ['3', '5', '7', '8'],
    correct: 3,
  },
  {
    q: 'Complete the analogy: Doctor is to Hospital as Teacher is to?',
    options: ['Office', 'School', 'Shop', 'Court'],
    correct: 1,
  },
  {
    q: 'Complete the analogy: Pen is to Write as Knife is to?',
    options: ['Cut', 'Cook', 'Draw', 'Paint'],
    correct: 0,
  },
  {
    q: 'Complete the analogy: Bird is to Nest as Man is to?',
    options: ['House', 'Tree', 'Cave', 'Office'],
    correct: 0,
  },
  {
    q: 'Complete the analogy: Foot is to Shoe as Hand is to?',
    options: ['Finger', 'Glove', 'Palm', 'Arm'],
    correct: 1,
  },
  {
    q: 'Complete the analogy: Day is to Sun as Night is to?',
    options: ['Moon', 'Star', 'Sky', 'Dark'],
    correct: 0,
  },
  {
    q: 'What comes next in the series: A, C, E, G, ___?',
    options: ['H', 'I', 'J', 'K'],
    correct: 1,
  },
  {
    q: 'What comes next in the series: B, D, F, H, ___?',
    options: ['I', 'J', 'K', 'L'],
    correct: 1,
  },
  {
    q: 'What comes next in the series: Z, X, V, T, ___?',
    options: ['S', 'R', 'Q', 'U'],
    correct: 1,
  },
  {
    q: "In a certain code, CAT is written as DBU. How is DOG written in that code?",
    options: ['EPH', 'EPI', 'FPH', 'EOH'],
    correct: 0,
  },
  {
    q: "In a certain code, BOY is written as CPZ. How is GIRL written in that code?",
    options: ['HJSM', 'HJMS', 'HJSN', 'HISM'],
    correct: 0,
  },
  {
    q: "If 'A' is coded as 1, 'B' as 2, 'C' as 3, and so on, what number represents 'J'?",
    options: ['9', '10', '11', '8'],
    correct: 1,
  },
  {
    q: "If 'A' is coded as 1, 'B' as 2, and so on, what number represents 'E'?",
    options: ['4', '5', '6', '3'],
    correct: 1,
  },
  {
    q: "Pointing to a photograph, a man says, 'She is the daughter of my grandfather's only son.' How is the girl related to the man?",
    options: ['Sister', 'Daughter', 'Niece', 'Cousin'],
    correct: 0,
  },
  {
    q: 'A is the brother of B. B is the sister of C. How is A related to C?',
    options: ['Brother', 'Sister', 'Father', 'Uncle'],
    correct: 0,
  },
  {
    q: "Pointing to a man, a woman says, 'He is the son of my mother's only daughter.' How is the man related to the woman?",
    options: ['Son', 'Brother', 'Nephew', 'Husband'],
    correct: 0,
  },
  {
    q: 'A man walks 5 km to the East and then turns South and walks 5 km. In which direction is he from the starting point?',
    options: ['North-East', 'South-East', 'South-West', 'North-West'],
    correct: 1,
  },
  {
    q: 'A man walks 10 km North, then turns West and walks 10 km. In which direction is he from the starting point?',
    options: ['North-West', 'North-East', 'South-West', 'South-East'],
    correct: 0,
  },
  {
    q: 'A man faces North. He turns 90° clockwise, then 180°. Which direction is he facing now?',
    options: ['North', 'South', 'East', 'West'],
    correct: 3,
  },
  {
    q: 'A man faces South. He turns 90° anticlockwise. Which direction is he facing now?',
    options: ['North', 'East', 'West', 'South'],
    correct: 1,
  },
  {
    q: 'Which number should replace the question mark: 5, 10, 20, 40, ?',
    options: ['45', '60', '80', '50'],
    correct: 2,
  },
  {
    q: 'Which number should replace the question mark: 2, 6, 18, 54, ?',
    options: ['108', '162', '216', '81'],
    correct: 1,
  },
  {
    q: 'Which number should replace the question mark: 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '10'],
    correct: 2,
  },
  {
    q: 'Which number should replace the question mark: 100, 90, 81, 73, ?',
    options: ['66', '67', '68', '65'],
    correct: 0,
  },
  {
    q: 'Find the missing letter: A, D, G, J, ___?',
    options: ['K', 'L', 'M', 'N'],
    correct: 2,
  },
  {
    q: 'Find the missing letter: Z, Y, X, W, ___?',
    options: ['U', 'V', 'T', 'S'],
    correct: 1,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Delhi', 'Mumbai', 'Kolkata', 'India'],
    correct: 3,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Wheat', 'Rice', 'Maize', 'Cotton'],
    correct: 3,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Guitar', 'Violin', 'Flute', 'Painting'],
    correct: 3,
  },
  {
    q: 'Choose the word that is different from the rest:',
    options: ['Square', 'Rectangle', 'Triangle', 'Sphere'],
    correct: 3,
  },
  {
    q: "If 'RIVER' is coded as 'SJWFS', how is 'TABLE' coded?",
    options: ['UBCMF', 'UBMCF', 'VBCMF', 'UCBMF'],
    correct: 0,
  },
  {
    q: "If in a certain language, 'GARDEN' is written as 'HBSEFO', how is 'FLOWER' written?",
    options: ['GMPXFS', 'GMPXES', 'FMPXFS', 'GNPXFS'],
    correct: 0,
  },
  {
    q: 'Ravi is taller than Mohan. Mohan is taller than Suresh. Who is the tallest?',
    options: ['Ravi', 'Mohan', 'Suresh', 'Cannot be determined'],
    correct: 0,
  },
  {
    q: 'In a row of children, Raj is 7th from the left and 12th from the right. How many children are there in the row?',
    options: ['18', '19', '20', '17'],
    correct: 0,
  },
  {
    q: 'In a row, Priya is 5th from the left and 10th from the right. How many students are there in the row?',
    options: ['13', '14', '15', '16'],
    correct: 1,
  },
  {
    q: 'Which word does NOT belong with the others:',
    options: ['Inch', 'Foot', 'Yard', 'Ounce'],
    correct: 3,
  },
  {
    q: 'Which word does NOT belong with the others:',
    options: ['Litre', 'Gram', 'Kilogram', 'Tonne'],
    correct: 0,
  },
  {
    q: 'Complete the series: 2, 5, 10, 17, 26, ___?',
    options: ['35', '37', '36', '38'],
    correct: 1,
  },
  {
    q: 'Complete the series: 3, 9, 27, 81, ___?',
    options: ['162', '243', '324', '729'],
    correct: 1,
  },
  {
    q: "If MONDAY is coded as NPOEBZ, how is FRIDAY coded?",
    options: ['GSJEBZ', 'GSJEBX', 'GSIEBZ', 'HSJEBZ'],
    correct: 0,
  },
  {
    q: 'Find the next term: 1, 4, 9, 16, 25, ___?',
    options: ['30', '36', '35', '32'],
    correct: 1,
  },
  {
    q: 'Find the next term: 10, 20, 40, 80, ___?',
    options: ['120', '140', '160', '100'],
    correct: 2,
  },
  {
    q: "If 'A' is written as 'Z', 'B' as 'Y', 'C' as 'X', and so on (reverse alphabet), how is 'CAB' written?",
    options: ['XZY', 'XYZ', 'ZYX', 'YXZ'],
    correct: 0,
  },
  {
    q: "Pointing to a boy, a man said, 'His mother is the only daughter of my mother.' How is the man related to the boy?",
    options: ['Father', 'Uncle', 'Grandfather', 'Brother'],
    correct: 1,
  },
  {
    q: 'Among five friends, P is taller than Q but shorter than R. S is taller than R, and T is shorter than Q. Who is the tallest?',
    options: ['P', 'R', 'S', 'T'],
    correct: 2,
  },
  {
    q: 'Complete the series: AZ, BY, CX, DW, ___?',
    options: ['EV', 'FU', 'EU', 'FV'],
    correct: 0,
  },
].map((item) => ({ ...item, subject: 'General Intelligence & Reasoning' }));

const englishLanguage = [
  {
    q: "Choose the synonym of 'Happy'.",
    options: ['Sad', 'Joyful', 'Angry', 'Tired'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Brave'.",
    options: ['Courageous', 'Coward', 'Weak', 'Timid'],
    correct: 0,
  },
  {
    q: "Choose the synonym of 'Huge'.",
    options: ['Tiny', 'Small', 'Enormous', 'Narrow'],
    correct: 2,
  },
  {
    q: "Choose the synonym of 'Begin'.",
    options: ['End', 'Commence', 'Stop', 'Finish'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Rapid'.",
    options: ['Slow', 'Quick', 'Lazy', 'Steady'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Ancient'.",
    options: ['Modern', 'Old', 'New', 'Recent'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Wealthy'.",
    options: ['Poor', 'Rich', 'Needy', 'Humble'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Clever'.",
    options: ['Foolish', 'Dull', 'Intelligent', 'Slow'],
    correct: 2,
  },
  {
    q: "Choose the synonym of 'Fragile'.",
    options: ['Strong', 'Delicate', 'Tough', 'Sturdy'],
    correct: 1,
  },
  {
    q: "Choose the synonym of 'Generous'.",
    options: ['Selfish', 'Stingy', 'Kind', 'Rude'],
    correct: 2,
  },
  {
    q: "Choose the antonym of 'Honest'.",
    options: ['Truthful', 'Sincere', 'Dishonest', 'Loyal'],
    correct: 2,
  },
  {
    q: "Choose the antonym of 'Victory'.",
    options: ['Success', 'Win', 'Defeat', 'Triumph'],
    correct: 2,
  },
  {
    q: "Choose the antonym of 'Permanent'.",
    options: ['Temporary', 'Lasting', 'Stable', 'Fixed'],
    correct: 0,
  },
  {
    q: "Choose the antonym of 'Increase'.",
    options: ['Rise', 'Decrease', 'Grow', 'Expand'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Innocent'.",
    options: ['Guilty', 'Pure', 'Naive', 'Simple'],
    correct: 0,
  },
  {
    q: "Choose the antonym of 'Arrival'.",
    options: ['Entry', 'Departure', 'Coming', 'Approach'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Transparent'.",
    options: ['Clear', 'Opaque', 'Visible', 'Bright'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Optimistic'.",
    options: ['Hopeful', 'Positive', 'Pessimistic', 'Confident'],
    correct: 2,
  },
  {
    q: "Choose the antonym of 'Scarcity'.",
    options: ['Shortage', 'Abundance', 'Lack', 'Deficiency'],
    correct: 1,
  },
  {
    q: "Choose the antonym of 'Ancient'.",
    options: ['Modern', 'Old', 'Antique', 'Historic'],
    correct: 0,
  },
  {
    q: 'A person who studies birds is called a?',
    options: ['Zoologist', 'Ornithologist', 'Botanist', 'Entomologist'],
    correct: 1,
  },
  {
    q: 'A person who cannot read or write is called?',
    options: ['Illiterate', 'Ignorant', 'Innocent', 'Immature'],
    correct: 0,
  },
  {
    q: 'A place where coins are made is called a?',
    options: ['Treasury', 'Mint', 'Bank', 'Vault'],
    correct: 1,
  },
  {
    q: 'A person who loves books is called a?',
    options: ['Bibliophile', 'Bibliographer', 'Librarian', 'Linguist'],
    correct: 0,
  },
  {
    q: 'One who is unable to speak is called?',
    options: ['Deaf', 'Dumb (Mute)', 'Blind', 'Lame'],
    correct: 1,
  },
  {
    q: 'A government by the people is called?',
    options: ['Monarchy', 'Democracy', 'Autocracy', 'Theocracy'],
    correct: 1,
  },
  {
    q: 'A person who walks on foot is called a?',
    options: ['Pedestrian', 'Passenger', 'Commuter', 'Traveller'],
    correct: 0,
  },
  {
    q: 'A list of books with references is called a?',
    options: ['Catalogue', 'Bibliography', 'Directory', 'Index'],
    correct: 1,
  },
  {
    q: 'A doctor who treats diseases of the heart is called a?',
    options: ['Neurologist', 'Cardiologist', 'Dermatologist', 'Orthopedist'],
    correct: 1,
  },
  {
    q: 'A person who studies the stars and planets is called?',
    options: ['Astrologer', 'Astronomer', 'Geologist', 'Physicist'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: She ___ to school every day.',
    options: ['go', 'goes', 'gone', 'going'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: They ___ playing football now.',
    options: ['is', 'am', 'are', 'was'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: He ___ his homework yesterday.',
    options: ['do', 'did', 'does', 'doing'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: I have ___ apple in my bag.',
    options: ['a', 'an', 'the', 'some'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: She is ___ honest girl.',
    options: ['a', 'an', 'the', 'no article'],
    correct: 1,
  },
  {
    q: 'Choose the correct preposition: The book is ___ the table.',
    options: ['in', 'on', 'at', 'under'],
    correct: 1,
  },
  {
    q: 'Choose the correct preposition: He is good ___ mathematics.',
    options: ['in', 'at', 'on', 'with'],
    correct: 1,
  },
  {
    q: 'Choose the correct option: Neither of the boys ___ present.',
    options: ['were', 'are', 'is', 'be'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: One of the students ___ absent today.',
    options: ['were', 'are', 'is', 'be'],
    correct: 2,
  },
  {
    q: 'Choose the correct option: She has been living here ___ 2015.',
    options: ['for', 'since', 'from', 'at'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to break the ice' mean?",
    options: ['To start a conversation', 'To destroy something', 'To cause trouble', 'To end a relationship'],
    correct: 0,
  },
  {
    q: "What does the idiom 'once in a blue moon' mean?",
    options: ['Very often', 'Rarely', 'Every month', 'At night'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to spill the beans' mean?",
    options: ['To cook food', 'To reveal a secret', 'To waste resources', 'To argue'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to hit the sack' mean?",
    options: ['To attack someone', 'To go to sleep', 'To lose a game', 'To get angry'],
    correct: 1,
  },
  {
    q: "What does the idiom 'a piece of cake' mean?",
    options: ['A difficult task', 'A very easy task', 'A small snack', 'A celebration'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to cost an arm and a leg' mean?",
    options: ['To be injured', 'To be very expensive', 'To work hard', 'To be cheap'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to burn the midnight oil' mean?",
    options: ['To waste time', 'To work or study late into the night', 'To cook dinner', 'To relax'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to let the cat out of the bag' mean?",
    options: ['To free an animal', 'To reveal a secret unintentionally', 'To play a prank', 'To lose something'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to add fuel to the fire' mean?",
    options: ['To calm a situation', 'To make a situation worse', 'To start a fire', 'To help someone'],
    correct: 1,
  },
  {
    q: "What does the idiom 'to turn over a new leaf' mean?",
    options: ['To start behaving in a better way', 'To change jobs', 'To read a book', 'To travel somewhere new'],
    correct: 0,
  },
].map((item) => ({ ...item, subject: 'English Language' }));

export const sscQuestions = [
  ...generalAwareness,
  ...quantitativeAptitude,
  ...reasoning,
  ...englishLanguage,
];
