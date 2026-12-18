// UPSC Civil Services Prelims (General Studies Paper I) style mock test.
// Original practice questions written to match the subject spread and difficulty
// of past UPSC Prelims papers (Polity, History, Geography, Economy, Science & Tech,
// Environment, Current Affairs). Not a reproduction of any specific year's paper.

const polity = [
  {
    q: "Who is known as the 'Father of the Indian Constitution'?",
    options: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'],
    correct: 1,
  },
  {
    q: 'On which date was the Constitution of India adopted by the Constituent Assembly?',
    options: ['26 January 1950', '15 August 1947', '26 November 1949', '26 January 1949'],
    correct: 2,
  },
  {
    q: 'On which date did the Constitution of India come into force?',
    options: ['26 November 1949', '15 August 1947', '26 January 1950', '2 October 1950'],
    correct: 2,
  },
  {
    q: 'How many Articles did the original Constitution of India contain?',
    options: ['395', '448', '470', '444'],
    correct: 0,
  },
  {
    q: 'How many Schedules did the original Constitution of India contain?',
    options: ['8', '12', '9', '10'],
    correct: 0,
  },
  {
    q: 'How many Fundamental Rights are currently guaranteed under Part III of the Constitution?',
    options: ['7', '6', '5', '8'],
    correct: 1,
  },
  {
    q: 'Which Article guarantees the Right to Constitutional Remedies?',
    options: ['Article 19', 'Article 21', 'Article 32', 'Article 14'],
    correct: 2,
  },
  {
    q: "Who described Article 32 as the 'heart and soul' of the Constitution?",
    options: ['Jawaharlal Nehru', 'Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'Sardar Patel'],
    correct: 1,
  },
  {
    q: "The concept of 'Directive Principles of State Policy' was borrowed from the constitution of which country?",
    options: ['USA', 'UK', 'Ireland', 'Canada'],
    correct: 2,
  },
  {
    q: "The concept of Fundamental Rights in the Indian Constitution was borrowed from which country's constitution?",
    options: ['UK', 'USA', 'Ireland', 'France'],
    correct: 1,
  },
  {
    q: 'Which Constitutional Amendment added the Fundamental Duties to the Constitution?',
    options: ['42nd Amendment', '44th Amendment', '73rd Amendment', '52nd Amendment'],
    correct: 0,
  },
  {
    q: 'How many Fundamental Duties are listed under Article 51A?',
    options: ['10', '11', '12', '9'],
    correct: 1,
  },
  {
    q: 'Who was the Chairman of the Drafting Committee of the Constituent Assembly?',
    options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'K.M. Munshi'],
    correct: 2,
  },
  {
    q: 'Who was the President of the Constituent Assembly of India?',
    options: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'C. Rajagopalachari'],
    correct: 1,
  },
  {
    q: 'The 73rd Constitutional Amendment Act is related to?',
    options: ['Municipalities', 'Panchayati Raj institutions', 'Anti-defection law', 'GST'],
    correct: 1,
  },
  {
    q: 'The 74th Constitutional Amendment Act is related to?',
    options: [
      'Panchayati Raj institutions',
      'Municipalities / Urban local bodies',
      'Fundamental Duties',
      'Emergency provisions',
    ],
    correct: 1,
  },
  {
    q: 'What is the minimum age to become a member of the Lok Sabha?',
    options: ['21 years', '25 years', '30 years', '35 years'],
    correct: 1,
  },
  {
    q: 'What is the minimum age to become a member of the Rajya Sabha?',
    options: ['25 years', '28 years', '30 years', '35 years'],
    correct: 2,
  },
  {
    q: 'Who is the ex-officio Chairman of the Rajya Sabha?',
    options: ['The President of India', 'The Speaker of Lok Sabha', 'The Vice President of India', 'The Chief Justice of India'],
    correct: 2,
  },
  {
    q: 'Who appoints the Chief Justice of India?',
    options: ['The Prime Minister', 'The President of India', 'The Parliament', 'The Law Minister'],
    correct: 1,
  },
  {
    q: 'What is the retirement age of a Supreme Court judge in India?',
    options: ['62 years', '65 years', '60 years', '70 years'],
    correct: 1,
  },
  {
    q: 'What is the retirement age of a High Court judge in India?',
    options: ['60 years', '62 years', '65 years', '58 years'],
    correct: 1,
  },
  {
    q: 'Which Article of the Constitution provides for the establishment of the Election Commission of India?',
    options: ['Article 315', 'Article 320', 'Article 324', 'Article 280'],
    correct: 2,
  },
  {
    q: "Which constitutional body is known as the 'Guardian of the Public Purse'?",
    options: ['Finance Commission', 'NITI Aayog', 'Comptroller and Auditor General (CAG)', 'Reserve Bank of India'],
    correct: 2,
  },
  {
    q: 'Which Article of the Constitution abolished untouchability?',
    options: ['Article 14', 'Article 15', 'Article 17', 'Article 19'],
    correct: 2,
  },
  {
    q: 'Which Article provides free and compulsory education as a Fundamental Right?',
    options: ['Article 21', 'Article 21A', 'Article 45', 'Article 51A'],
    correct: 1,
  },
  {
    q: 'Who was the first Speaker of the Lok Sabha?',
    options: ['Neelam Sanjiva Reddy', 'G.V. Mavalankar', 'Hukam Singh', 'Balram Jakhar'],
    correct: 1,
  },
  {
    q: 'What is the term of office of the President of India?',
    options: ['4 years', '5 years', '6 years', '7 years'],
    correct: 1,
  },
  {
    q: 'Who was the first woman President of India?',
    options: ['Droupadi Murmu', 'Pratibha Patil', 'Sarojini Naidu', 'Indira Gandhi'],
    correct: 1,
  },
  {
    q: 'Which Schedule of the Constitution contains the Anti-Defection Law?',
    options: ['Ninth Schedule', 'Tenth Schedule', 'Eighth Schedule', 'Second Schedule'],
    correct: 1,
  },
  {
    q: 'National Emergency under the Indian Constitution is covered under which Article?',
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
    correct: 0,
  },
  {
    q: "President's Rule in a State is imposed under which Article?",
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 370'],
    correct: 1,
  },
  {
    q: 'Financial Emergency in India is covered under which Article?',
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 365'],
    correct: 2,
  },
  {
    q: 'Who appoints the Governor of a State in India?',
    options: ['The Prime Minister', 'The President of India', 'The Chief Minister', 'The Parliament'],
    correct: 1,
  },
  {
    q: 'Which constitutional body recommends the distribution of tax revenues between the Centre and the States?',
    options: ['Planning Commission', 'NITI Aayog', 'Finance Commission', 'GST Council'],
    correct: 2,
  },
].map((item) => ({ ...item, subject: 'Polity' }));

const history = [
  {
    q: 'Who founded the Mauryan Empire?',
    options: ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Samudragupta'],
    correct: 1,
  },
  {
    q: 'Which Mauryan ruler adopted Buddhism after the Kalinga War?',
    options: ['Chandragupta Maurya', 'Bindusara', 'Ashoka', 'Dasaratha'],
    correct: 2,
  },
  {
    q: 'In which year was the Battle of Plassey fought?',
    options: ['1757', '1764', '1761', '1526'],
    correct: 0,
  },
  {
    q: 'In which year was the Battle of Buxar fought?',
    options: ['1757', '1764', '1770', '1803'],
    correct: 1,
  },
  {
    q: 'Who founded the Mughal Empire?',
    options: ['Akbar', 'Humayun', 'Babur', 'Shah Jahan'],
    correct: 2,
  },
  {
    q: 'The Mughal Empire was founded after which battle?',
    options: ['Battle of Plassey', 'Battle of Panipat (1526)', 'Battle of Haldighati', 'Battle of Buxar'],
    correct: 1,
  },
  {
    q: 'Who built the Taj Mahal?',
    options: ['Akbar', 'Jahangir', 'Shah Jahan', 'Aurangzeb'],
    correct: 2,
  },
  {
    q: 'Who was the last Mughal Emperor?',
    options: ['Akbar II', 'Bahadur Shah Zafar II', 'Shah Alam II', 'Farrukhsiyar'],
    correct: 1,
  },
  {
    q: 'In which year was the Indian National Congress founded?',
    options: ['1857', '1885', '1905', '1920'],
    correct: 1,
  },
  {
    q: 'Who founded the Indian National Congress?',
    options: ['A.O. Hume', 'W.C. Bonnerjee', 'Dadabhai Naoroji', 'Surendranath Banerjee'],
    correct: 0,
  },
  {
    q: 'Who was the first President of the Indian National Congress?',
    options: ['A.O. Hume', 'Dadabhai Naoroji', 'W.C. Bonnerjee', 'Badruddin Tyabji'],
    correct: 2,
  },
  {
    q: 'In which year did the Jallianwala Bagh massacre take place?',
    options: ['1915', '1919', '1920', '1922'],
    correct: 1,
  },
  {
    q: 'In which year was the Non-Cooperation Movement launched?',
    options: ['1920', '1930', '1942', '1905'],
    correct: 0,
  },
  {
    q: 'In which year did the Civil Disobedience Movement (Dandi March) begin?',
    options: ['1920', '1930', '1942', '1947'],
    correct: 1,
  },
  {
    q: 'In which year was the Quit India Movement launched?',
    options: ['1920', '1930', '1942', '1945'],
    correct: 2,
  },
  {
    q: "Who gave the slogan 'Do or Die' during the Quit India Movement?",
    options: ['Subhas Chandra Bose', 'Jawaharlal Nehru', 'Mahatma Gandhi', 'Bal Gangadhar Tilak'],
    correct: 2,
  },
  {
    q: 'On which date did India gain independence?',
    options: ['26 January 1950', '15 August 1947', '2 October 1947', '26 November 1949'],
    correct: 1,
  },
  {
    q: "Who was India's first Prime Minister?",
    options: ['Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Sardar Patel', 'Lal Bahadur Shastri'],
    correct: 1,
  },
  {
    q: 'Who was the Viceroy of India at the time of independence?',
    options: ['Lord Wavell', 'Lord Mountbatten', 'Lord Linlithgow', 'Lord Curzon'],
    correct: 1,
  },
  {
    q: 'The Government of India Act, 1935 provided for?',
    options: ['Complete independence', 'Provincial autonomy', 'Partition of India', 'Dyarchy only'],
    correct: 1,
  },
  {
    q: 'Subhas Chandra Bose led which armed force formed to fight British rule?',
    options: [
      'Indian National Army (Azad Hind Fauj)',
      'Hindustan Socialist Republican Association',
      'Ghadar Party',
      'Anushilan Samiti',
    ],
    correct: 0,
  },
  {
    q: 'In which year did Lord Curzon partition Bengal?',
    options: ['1905', '1911', '1919', '1909'],
    correct: 0,
  },
  {
    q: 'The Swadeshi Movement arose mainly in response to?',
    options: ['The Rowlatt Act', 'The Partition of Bengal', 'The Simon Commission', 'The Jallianwala Bagh massacre'],
    correct: 1,
  },
  {
    q: "Who started the newspaper 'Young India'?",
    options: ['Bal Gangadhar Tilak', 'Mahatma Gandhi', 'Jawaharlal Nehru', 'Lala Lajpat Rai'],
    correct: 1,
  },
  {
    q: 'In which year was the Rowlatt Act passed?',
    options: ['1915', '1919', '1909', '1935'],
    correct: 1,
  },
  {
    q: 'In which year did the Simon Commission visit India?',
    options: ['1919', '1928', '1930', '1935'],
    correct: 1,
  },
  {
    q: 'The Lahore Session of the Congress (1929) is notable for?',
    options: [
      'Formation of the Muslim League',
      'Declaration of Purna Swaraj (complete independence)',
      'The Non-Cooperation Resolution',
      'Partition of Bengal',
    ],
    correct: 1,
  },
  {
    q: 'In which year did the Cripps Mission come to India?',
    options: ['1940', '1942', '1946', '1947'],
    correct: 1,
  },
  {
    q: 'In which year was the Cabinet Mission Plan presented?',
    options: ['1942', '1945', '1946', '1947'],
    correct: 2,
  },
  {
    q: "Who is popularly known as the 'Iron Man of India'?",
    options: ['Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Bhagat Singh', 'Subhas Chandra Bose'],
    correct: 1,
  },
  {
    q: 'Who played the key role in integrating the princely states into the Indian Union after independence?',
    options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Sardar Vallabhbhai Patel', 'Lal Bahadur Shastri'],
    correct: 2,
  },
  {
    q: 'The Harappan Civilization is also known as?',
    options: ['Vedic Civilization', 'Indus Valley Civilization', 'Gangetic Civilization', 'Deccan Civilization'],
    correct: 1,
  },
  {
    q: 'The Harappan city of Mohenjo-daro was located on the banks of which river?',
    options: ['Ganga', 'Yamuna', 'Indus', 'Saraswati'],
    correct: 2,
  },
  {
    q: "Which Gupta ruler is associated with the title 'Vikramaditya'?",
    options: ['Samudragupta', 'Chandragupta I', 'Chandragupta II', 'Kumaragupta'],
    correct: 2,
  },
  {
    q: 'The Chinese traveler Fa-Hien visited India during the reign of?',
    options: ['Ashoka', 'Chandragupta Maurya', 'Chandragupta II', 'Harshavardhana'],
    correct: 2,
  },
].map((item) => ({ ...item, subject: 'History' }));

const geography = [
  {
    q: 'Which is the longest river in India?',
    options: ['Godavari', 'Yamuna', 'Narmada', 'Ganga'],
    correct: 3,
  },
  {
    q: 'Which river is considered the longest river flowing entirely within India?',
    options: ['Ganga', 'Godavari', 'Krishna', 'Narmada'],
    correct: 1,
  },
  {
    q: 'Which is the largest state in India by area?',
    options: ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'],
    correct: 1,
  },
  {
    q: 'Which is the smallest state in India by area?',
    options: ['Sikkim', 'Tripura', 'Goa', 'Nagaland'],
    correct: 2,
  },
  {
    q: 'Which is the most populous state in India?',
    options: ['Maharashtra', 'Bihar', 'Uttar Pradesh', 'West Bengal'],
    correct: 2,
  },
  {
    q: 'Which is the highest peak in India?',
    options: ['Nanda Devi', 'Kangchenjunga', 'K2', 'Anamudi'],
    correct: 1,
  },
  {
    q: 'Which is the highest peak in the world?',
    options: ['K2', 'Kangchenjunga', 'Mount Everest', 'Makalu'],
    correct: 2,
  },
  {
    q: 'The Tropic of Cancer passes through how many Indian states?',
    options: ['6', '7', '8', '9'],
    correct: 2,
  },
  {
    q: 'Which is the southernmost point of India?',
    options: ['Kanyakumari', 'Indira Point', 'Rameswaram', 'Kavaratti'],
    correct: 1,
  },
  {
    q: 'Which is the largest desert in India?',
    options: ['Rann of Kutch', 'Thar Desert', 'Deccan Desert', 'Rajasthan Desert'],
    correct: 1,
  },
  {
    q: 'Which Indian state has the longest coastline?',
    options: ['Maharashtra', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh'],
    correct: 2,
  },
  {
    q: "India's Standard Time is based on the longitude passing near which city?",
    options: ['Delhi', 'Mumbai', 'Mirzapur', 'Kolkata'],
    correct: 2,
  },
  {
    q: 'The Western Ghats are also known as?',
    options: ['Satpura', 'Sahyadri', 'Vindhya', 'Aravalli'],
    correct: 1,
  },
  {
    q: 'The Deccan Plateau is bounded by the Western Ghats and which other range on the east?',
    options: ['Aravalli Range', 'Vindhya Range', 'Eastern Ghats', 'Satpura Range'],
    correct: 2,
  },
  {
    q: 'Which is the largest freshwater lake in India?',
    options: ['Dal Lake', 'Chilika Lake', 'Wular Lake', 'Sambhar Lake'],
    correct: 2,
  },
  {
    q: 'Which is the largest saltwater lake in India?',
    options: ['Wular Lake', 'Chilika Lake', 'Sambhar Lake', 'Pulicat Lake'],
    correct: 1,
  },
  {
    q: "Which river is known as the 'Sorrow of Bihar'?",
    options: ['Ganga', 'Kosi', 'Son', 'Gandak'],
    correct: 1,
  },
  {
    q: "Which river is known as the 'Sorrow of Bengal'?",
    options: ['Hooghly', 'Damodar', 'Teesta', 'Mahananda'],
    correct: 1,
  },
  {
    q: "Mount K2, the world's second highest peak, lies in which mountain range?",
    options: ['Himalayas', 'Karakoram', 'Hindu Kush', 'Pamir'],
    correct: 1,
  },
  {
    q: 'Which is the largest river basin in India?',
    options: ['Godavari basin', 'Krishna basin', 'Ganga basin', 'Brahmaputra basin'],
    correct: 2,
  },
  {
    q: "India's only active volcano is located on which island?",
    options: ['Andaman Island', 'Barren Island', 'Nicobar Island', 'Lakshadweep'],
    correct: 1,
  },
  {
    q: 'Which Indian state is the largest producer of tea?',
    options: ['West Bengal', 'Kerala', 'Assam', 'Tamil Nadu'],
    correct: 2,
  },
  {
    q: 'Which is the largest coffee-producing state in India?',
    options: ['Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh'],
    correct: 2,
  },
  {
    q: 'The Sundarbans Delta is formed mainly by which rivers?',
    options: ['Ganga, Brahmaputra and Meghna', 'Godavari and Krishna', 'Indus and Sutlej', 'Mahanadi and Kaveri'],
    correct: 0,
  },
  {
    q: 'Which strait separates India and Sri Lanka?',
    options: ['Palk Strait', 'Ten Degree Channel', 'Bering Strait', 'Strait of Malacca'],
    correct: 0,
  },
  {
    q: 'The Suez Canal connects the Mediterranean Sea with which sea?',
    options: ['Red Sea', 'Arabian Sea', 'Black Sea', 'Caspian Sea'],
    correct: 0,
  },
  {
    q: 'Which is the largest continent in the world?',
    options: ['Africa', 'Asia', 'North America', 'Europe'],
    correct: 1,
  },
  {
    q: 'Which is the smallest continent in the world?',
    options: ['Europe', 'Antarctica', 'Australia', 'South America'],
    correct: 2,
  },
  {
    q: 'Which is the longest river in the world?',
    options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
    correct: 1,
  },
  {
    q: 'Which is the largest hot desert in the world?',
    options: ['Thar Desert', 'Gobi Desert', 'Sahara Desert', 'Kalahari Desert'],
    correct: 2,
  },
].map((item) => ({ ...item, subject: 'Geography' }));

const economy = [
  {
    q: 'In which year was the Reserve Bank of India (RBI) established?',
    options: ['1935', '1947', '1950', '1969'],
    correct: 0,
  },
  {
    q: 'Who regulates the securities market in India?',
    options: ['RBI', 'SEBI', 'IRDAI', 'NABARD'],
    correct: 1,
  },
  {
    q: 'Who regulates the insurance sector in India?',
    options: ['SEBI', 'IRDAI', 'RBI', 'PFRDA'],
    correct: 1,
  },
  {
    q: 'NITI Aayog replaced which body in 2015?',
    options: ['Finance Commission', 'Planning Commission', 'National Development Council', 'GST Council'],
    correct: 1,
  },
  {
    q: 'Who was the first Governor of the Reserve Bank of India?',
    options: ['C.D. Deshmukh', 'Sir Osborne Smith', 'Benegal Rama Rau', 'Sir James Taylor'],
    correct: 1,
  },
  {
    q: 'From which date was GST implemented in India?',
    options: ['1 April 2017', '1 July 2017', '1 January 2018', '1 July 2016'],
    correct: 1,
  },
  {
    q: 'GST in India is a form of which type of tax?',
    options: ['Direct tax', 'Indirect tax', 'Wealth tax', 'Corporate tax'],
    correct: 1,
  },
  {
    q: 'What does GDP stand for?',
    options: ['Gross Domestic Product', 'General Development Plan', 'Gross Development Product', 'Government Domestic Policy'],
    correct: 0,
  },
  {
    q: 'What does GST stand for?',
    options: ['Government Service Tax', 'Goods and Supply Tax', 'Goods and Services Tax', 'General Sales Tax'],
    correct: 2,
  },
  {
    q: "Which government introduced the concept of the 'Rolling Plan' in India?",
    options: ["Indira Gandhi's government", "Morarji Desai's government", "Rajiv Gandhi's government", "Jawaharlal Nehru's government"],
    correct: 1,
  },
  {
    q: "In which year was the RBI's Monetary Policy Committee (MPC) constituted?",
    options: ['2014', '2016', '2018', '2010'],
    correct: 1,
  },
  {
    q: 'What is the full form of IMF?',
    options: ['International Monetary Fund', 'Indian Monetary Federation', 'International Money Forum', 'Inter-governmental Monetary Fund'],
    correct: 0,
  },
  {
    q: 'What is the full form of WTO?',
    options: ['World Tariff Organization', 'World Trade Organization', 'World Treasury Office', 'World Trust Organization'],
    correct: 1,
  },
  {
    q: 'Where is the headquarters of the World Bank located?',
    options: ['New York', 'Geneva', 'Washington, D.C.', 'Paris'],
    correct: 2,
  },
  {
    q: 'Where is the headquarters of the IMF located?',
    options: ['Washington, D.C.', 'Geneva', 'London', 'New York'],
    correct: 0,
  },
  {
    q: 'Where is the headquarters of the WTO located?',
    options: ['New York', 'Geneva', 'Paris', 'Brussels'],
    correct: 1,
  },
  {
    q: 'The establishment of NABARD was recommended by which committee?',
    options: ['Narasimham Committee', 'Shivaraman Committee', 'Chakravarty Committee', 'Rangarajan Committee'],
    correct: 1,
  },
  {
    q: 'What does NABARD stand for?',
    options: [
      'National Bank for Agriculture and Rural Development',
      'National Agency for Rural Development',
      'National Bank for Agricultural Reserves and Deposits',
      'National Authority for Rural Development',
    ],
    correct: 0,
  },
  {
    q: 'Which is the apex institution for housing finance in India?',
    options: ['NABARD', 'SIDBI', 'National Housing Bank', 'EXIM Bank'],
    correct: 2,
  },
  {
    q: 'Disinvestment refers to?',
    options: [
      'Increase in government spending',
      'Sale of government stake in public sector enterprises',
      'Printing of new currency',
      'Reduction in tax rates',
    ],
    correct: 1,
  },
  {
    q: 'Fiscal Deficit refers to?',
    options: [
      'Excess of imports over exports',
      'Excess of total government expenditure over total revenue (excluding borrowings)',
      'Excess of revenue over expenditure',
      'Total external debt of a country',
    ],
    correct: 1,
  },
  {
    q: 'Which of the following taxes was subsumed under GST?',
    options: ['Income Tax', 'Excise Duty', 'Corporate Tax', 'Customs Duty'],
    correct: 1,
  },
  {
    q: 'Who presents the Union Budget of India?',
    options: ['The Prime Minister', 'The President', 'The Finance Minister', 'The RBI Governor'],
    correct: 2,
  },
  {
    q: 'In which year was the first Union Budget of independent India presented?',
    options: ['1947', '1950', '1952', '1948'],
    correct: 0,
  },
  {
    q: 'Which international organization releases the Human Development Index (HDI)?',
    options: ['World Bank', 'UNDP', 'IMF', 'WTO'],
    correct: 1,
  },
  {
    q: "The 'Ease of Doing Business' rankings were historically released by which organization?",
    options: ['IMF', 'World Bank', 'WTO', 'United Nations'],
    correct: 1,
  },
  {
    q: "'Repo Rate' refers to the rate at which?",
    options: [
      'RBI borrows money from commercial banks',
      'Commercial banks lend to each other',
      'RBI lends money to commercial banks',
      'Banks lend to the government',
    ],
    correct: 2,
  },
  {
    q: "'Reverse Repo Rate' refers to the rate at which?",
    options: ['RBI lends to commercial banks', 'RBI borrows money from commercial banks', 'Government borrows from RBI', 'Banks lend to individuals'],
    correct: 1,
  },
  {
    q: "Which is India's central bank?",
    options: ['SBI', 'NABARD', 'Reserve Bank of India', 'SEBI'],
    correct: 2,
  },
  {
    q: 'The PM-KISAN scheme provides direct income support to?',
    options: ['Industrial workers', 'Farmers', 'Students', 'Senior citizens'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'Economy' }));

const science = [
  {
    q: "Who is known as the 'Father of the Indian Space Programme'?",
    options: ['Dr. Homi J. Bhabha', 'Dr. Vikram Sarabhai', 'Dr. APJ Abdul Kalam', 'Dr. Satish Dhawan'],
    correct: 1,
  },
  {
    q: 'In which year was ISRO established?',
    options: ['1962', '1969', '1972', '1975'],
    correct: 1,
  },
  {
    q: "What was the name of India's first satellite?",
    options: ['Bhaskara', 'Aryabhata', 'Rohini', 'INSAT-1'],
    correct: 1,
  },
  {
    q: "Which was India's first lunar mission?",
    options: ['Chandrayaan-2', 'Chandrayaan-1', 'Mangalyaan', 'Astrosat'],
    correct: 1,
  },
  {
    q: 'In which year did Chandrayaan-3 successfully land on the Moon?',
    options: ['2019', '2021', '2023', '2024'],
    correct: 2,
  },
  {
    q: 'Chandrayaan-3 landed near which region of the Moon?',
    options: ['North Pole region', 'Equatorial region', 'South Pole region', 'Far side centre'],
    correct: 2,
  },
  {
    q: "What is India's first Mars mission called?",
    options: ['Astrosat', 'Mangalyaan (Mars Orbiter Mission)', 'Aditya-L1', 'Chandrayaan-M'],
    correct: 1,
  },
  {
    q: 'In which year was Mangalyaan (Mars Orbiter Mission) launched?',
    options: ['2008', '2013', '2016', '2019'],
    correct: 1,
  },
  {
    q: "Which gas is most abundant in the Earth's atmosphere?",
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
    correct: 2,
  },
  {
    q: 'What is the chemical symbol for Gold?',
    options: ['Ag', 'Au', 'Gd', 'Go'],
    correct: 1,
  },
  {
    q: 'What is the SI unit of electric current?',
    options: ['Volt', 'Watt', 'Ampere', 'Ohm'],
    correct: 2,
  },
  {
    q: 'Who discovered Penicillin?',
    options: ['Louis Pasteur', 'Alexander Fleming', 'Robert Koch', 'Edward Jenner'],
    correct: 1,
  },
  {
    q: 'What does DNA stand for?',
    options: ['Deoxyribonucleic Acid', 'Dinucleic Acid', 'Deoxyribose Nuclear Acid', 'Dual Nucleic Acid'],
    correct: 0,
  },
  {
    q: 'Who proposed the Theory of Relativity?',
    options: ['Isaac Newton', 'Albert Einstein', 'Niels Bohr', 'Galileo Galilei'],
    correct: 1,
  },
  {
    q: "Which blood group is known as the 'universal donor'?",
    options: ['AB positive', 'O negative', 'A positive', 'B negative'],
    correct: 1,
  },
  {
    q: "Which blood group is known as the 'universal recipient'?",
    options: ['O negative', 'AB positive', 'A negative', 'B positive'],
    correct: 1,
  },
  {
    q: 'Which organ of the human body produces insulin?',
    options: ['Liver', 'Kidney', 'Pancreas', 'Spleen'],
    correct: 2,
  },
  {
    q: "What is the 'powerhouse of the cell' commonly called?",
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'],
    correct: 2,
  },
  {
    q: 'Which vitamin is produced in human skin on exposure to sunlight?',
    options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
    correct: 3,
  },
  {
    q: "What is the name of India's first indigenous aircraft carrier?",
    options: ['INS Vikramaditya', 'INS Vikrant', 'INS Arihant', 'INS Chakra'],
    correct: 1,
  },
  {
    q: "Which is India's heaviest and most powerful satellite launch vehicle?",
    options: ['PSLV', 'GSLV Mk II', 'LVM3 (GSLV Mk III)', 'SSLV'],
    correct: 2,
  },
  {
    q: "What does 'ISRO' stand for?",
    options: [
      'Indian Satellite Research Organisation',
      'Indian Space Research Organisation',
      'International Space Research Organisation',
      'Indian Science and Research Office',
    ],
    correct: 1,
  },
  {
    q: 'The BHIM app, used for digital payments in India, stands for?',
    options: ['Bharat Interface for Money', 'Banking Interface for Money', 'Bharat Integrated Money', 'Banking Index for Mobile'],
    correct: 0,
  },
  {
    q: "Who is regarded as the 'Father of the Indian Nuclear Programme'?",
    options: ['Dr. Vikram Sarabhai', 'Dr. Homi J. Bhabha', 'Dr. APJ Abdul Kalam', 'Dr. Raja Ramanna'],
    correct: 1,
  },
  {
    q: "India conducted its first nuclear test, codenamed 'Smiling Buddha', in which year?",
    options: ['1971', '1974', '1998', '1984'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'Science & Technology' }));

const environment = [
  {
    q: 'Which gas is primarily responsible for global warming?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
    correct: 1,
  },
  {
    q: 'The Kyoto Protocol is primarily related to?',
    options: ['Protection of wildlife', 'Reduction of greenhouse gas emissions', 'Conservation of wetlands', 'Ozone layer protection'],
    correct: 1,
  },
  {
    q: 'In which year was the Paris Agreement on climate change adopted?',
    options: ['2012', '2015', '2018', '2009'],
    correct: 1,
  },
  {
    q: "Which date is observed as 'World Environment Day'?",
    options: ['22 April', '5 June', '16 September', '3 March'],
    correct: 1,
  },
  {
    q: 'The Montreal Protocol is related to the protection of?',
    options: ['Forests', 'Wetlands', 'The ozone layer', 'Rivers'],
    correct: 2,
  },
  {
    q: 'Which layer of the atmosphere contains the ozone layer?',
    options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'],
    correct: 1,
  },
  {
    q: 'In which year was Project Tiger launched in India?',
    options: ['1969', '1973', '1980', '1992'],
    correct: 1,
  },
  {
    q: "Which is India's first national park?",
    options: ['Kaziranga National Park', 'Gir National Park', 'Jim Corbett National Park', 'Bandipur National Park'],
    correct: 2,
  },
  {
    q: 'Which is the largest national park in India by area?',
    options: ['Kaziranga National Park', 'Hemis National Park', 'Gir National Park', 'Sundarbans National Park'],
    correct: 1,
  },
  {
    q: 'The Ramsar Convention is related to the conservation of?',
    options: ['Forests', 'Wetlands', 'Mountains', 'Deserts'],
    correct: 1,
  },
  {
    q: 'The Chipko Movement was primarily related to?',
    options: ['Water conservation', 'Forest conservation', 'Wildlife protection', 'Soil conservation'],
    correct: 1,
  },
  {
    q: 'Who is closely associated with leading the Chipko Movement?',
    options: ['M.S. Swaminathan', 'Sunderlal Bahuguna', 'Medha Patkar', 'Vandana Shiva'],
    correct: 1,
  },
  {
    q: 'Which is the national animal of India?',
    options: ['Lion', 'Elephant', 'Tiger', 'Leopard'],
    correct: 2,
  },
  {
    q: 'Which is the national bird of India?',
    options: ['Parrot', 'Indian Peacock', 'Crane', 'Sparrow'],
    correct: 1,
  },
  {
    q: 'Which is the national aquatic animal of India?',
    options: ['Gharial', 'Ganges River Dolphin', 'Sea Turtle', 'Indian Otter'],
    correct: 1,
  },
  {
    q: 'Biosphere reserves are primarily established for?',
    options: ['Industrial development', 'Conservation of biodiversity and ecosystems', 'Tourism promotion only', 'Agricultural expansion'],
    correct: 1,
  },
  {
    q: 'The Western Ghats are recognized internationally as a?',
    options: ['Ramsar Site only', 'UNESCO World Heritage Site and biodiversity hotspot', 'Special Economic Zone', 'Trade corridor'],
    correct: 1,
  },
  {
    q: 'Which group of gases is most responsible for depleting the ozone layer?',
    options: ['Carbon dioxide', 'Methane', 'Chlorofluorocarbons (CFCs)', 'Nitrogen'],
    correct: 2,
  },
  {
    q: 'The Bishnoi community of Rajasthan is historically known for?',
    options: ['Trade and commerce', 'Protection of wildlife and trees', 'Textile weaving', 'Desert farming'],
    correct: 1,
  },
  {
    q: 'Which Act provides the main legal framework for wildlife protection in India?',
    options: ['Forest Conservation Act, 1980', 'Wildlife Protection Act, 1972', 'Environment Protection Act, 1986', 'Biological Diversity Act, 2002'],
    correct: 1,
  },
  {
    q: 'The Convention on Biological Diversity (CBD) was adopted at which summit?',
    options: ['Kyoto Summit', 'Rio Earth Summit (1992)', 'Paris Climate Summit', 'Stockholm Conference (1972)'],
    correct: 1,
  },
  {
    q: 'Which is the largest mangrove forest in the world?',
    options: ['Amazon Rainforest', 'Sundarbans', 'Western Ghats', 'Congo Basin'],
    correct: 1,
  },
  {
    q: 'The Compensatory Afforestation Fund (CAMPA) is related to?',
    options: [
      'Funding wildlife tourism',
      'Afforestation to compensate for forest land diverted for non-forest use',
      'Funding mining projects',
      'Urban park development',
    ],
    correct: 1,
  },
  {
    q: 'The Green Revolution in India is primarily associated with increased production of?',
    options: ['Cotton', 'Foodgrains, especially wheat', 'Sugarcane', 'Tea'],
    correct: 1,
  },
  {
    q: "Who is often called the 'Father of the Green Revolution in India'?",
    options: ['Verghese Kurien', 'M.S. Swaminathan', 'Norman Borlaug', 'C. Subramaniam'],
    correct: 1,
  },
].map((item) => ({ ...item, subject: 'Environment & Ecology' }));

const currentAffairs = [
  {
    q: 'Where is the headquarters of the United Nations located?',
    options: ['Geneva', 'New York', 'Paris', 'Vienna'],
    correct: 1,
  },
  {
    q: 'Where is the headquarters of UNESCO located?',
    options: ['New York', 'Geneva', 'Paris', 'Rome'],
    correct: 2,
  },
  {
    q: 'Where is the headquarters of the World Health Organization (WHO) located?',
    options: ['New York', 'Geneva', 'Paris', 'London'],
    correct: 1,
  },
  {
    q: 'How many permanent members does the UN Security Council have?',
    options: ['3', '5', '7', '10'],
    correct: 1,
  },
  {
    q: 'Which of the following is NOT a permanent member of the UN Security Council?',
    options: ['China', 'France', 'India', 'Russia'],
    correct: 2,
  },
  {
    q: 'What does SAARC stand for?',
    options: [
      'South Asian Alliance for Regional Cooperation',
      'South Asian Association for Regional Cooperation',
      'South Asia Regional Council',
      'South Asian Agreement for Rural Cooperation',
    ],
    correct: 1,
  },
  {
    q: 'BRICS originally stood for Brazil, Russia, India and China; which country was added later?',
    options: ['South Africa', 'Saudi Arabia', 'Indonesia', 'Mexico'],
    correct: 0,
  },
  {
    q: 'The G20 Summit 2023 was hosted by India in which city?',
    options: ['Mumbai', 'New Delhi', 'Bengaluru', 'Chennai'],
    correct: 1,
  },
  {
    q: "Which scheme is popularly known as India's rural employment guarantee scheme?",
    options: ['PM-KISAN', 'MGNREGA', 'Ayushman Bharat', 'Jan Dhan Yojana'],
    correct: 1,
  },
  {
    q: 'What does MGNREGA stand for?',
    options: [
      'Mahatma Gandhi National Rural Employment Guarantee Act',
      'Modi Government National Rural Employment Growth Act',
      'Mahatma Gandhi National Rural Education Guarantee Act',
      'Mahatma Gandhi National Road Employment Guarantee Act',
    ],
    correct: 0,
  },
  {
    q: 'The Ayushman Bharat scheme is primarily related to?',
    options: ['Rural employment', 'Health insurance for the poor', 'Financial inclusion', 'Girl child education'],
    correct: 1,
  },
  {
    q: 'In which year was the Swachh Bharat Abhiyan launched?',
    options: ['2014', '2015', '2016', '2019'],
    correct: 0,
  },
  {
    q: 'In which year was the Digital India initiative launched?',
    options: ['2014', '2015', '2016', '2017'],
    correct: 1,
  },
  {
    q: 'The Beti Bachao Beti Padhao scheme primarily aims to?',
    options: [
      "Promote boys' education",
      "Improve the child sex ratio and promote girls' education",
      'Provide pensions to elderly women',
      "Promote women's sports",
    ],
    correct: 1,
  },
  {
    q: 'The Pradhan Mantri Jan Dhan Yojana is primarily related to?',
    options: ['Crop insurance', 'Financial inclusion (opening bank accounts for all)', 'Housing for the poor', 'Skill development'],
    correct: 1,
  },
  {
    q: 'Which body awards the Nobel Prizes (except the Peace Prize)?',
    options: ['United Nations', 'The Nobel Foundation (Sweden)', 'UNESCO', 'International Olympic Committee'],
    correct: 1,
  },
  {
    q: 'The 2024 Summer Olympic Games were hosted by which city?',
    options: ['Tokyo', 'Los Angeles', 'Paris', 'London'],
    correct: 2,
  },
  {
    q: 'Which country hosted the ICC Cricket World Cup in 2023?',
    options: ['England', 'Australia', 'India', 'South Africa'],
    correct: 2,
  },
  {
    q: "Who was India's first Chief of Defence Staff (CDS)?",
    options: ['General Manoj Pande', 'General Bipin Rawat', 'General M.M. Naravane', 'Air Chief Marshal R.K.S. Bhadauria'],
    correct: 1,
  },
  {
    q: 'The headquarters of the World Trade Organization (WTO) is located in which city?',
    options: ['New York', 'Washington D.C.', 'Geneva', 'Brussels'],
    correct: 2,
  },
].map((item) => ({ ...item, subject: 'Current Affairs & GK' }));

export const upscPrelimsQuestions = [
  ...polity,
  ...history,
  ...geography,
  ...economy,
  ...science,
  ...environment,
  ...currentAffairs,
];
