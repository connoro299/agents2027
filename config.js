const EVENT = {
 "name": "Agents 2027",
 "draft": false,
 "start": "2027-02-10T12:00:00-05:00",
 "minutes": 270,
 "url": "https://agents2027.com/",
 "signupUrl": "https://script.google.com/macros/s/AKfycbwiQXaTOq1tyHBP-MZFCE0sTE8wP5sxpErFoazuoi3R_OUfiXC7hoalJVocoR3oEdTQlw/exec",
 "labels": true
};
const PANELS = [
 {
  "at": 10,
  "len": 30,
  "title": "Agents and customers",
  "text": "Companies already use agents to answer customers, sell to them and walk them through forms. What works, what customers think of it, and when a person should step in.",
  "host": "michael",
  "ask": [
   "Will any company still have a human support team in 2030?",
   "When customers send their own agents, does your brand still matter?",
   "What happens when customers like the agent more than your team?"
  ],
  "push": [
   "If yes, what do those people do all day?",
   "What wins an agent over: price, speed or loyalty?",
   "Do you tell them it’s an agent, or wait until they ask?"
  ],
  "reveal": "2027-01-12",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   },
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   }
  ]
 },
 {
  "at": 45,
  "len": 30,
  "title": "Voice, text and phone",
  "text": "More agents now pick up the phone and reply by text. How to make them sound right, answer fast and know when to stop talking.",
  "host": "connor",
  "ask": [
   "In five years, will we open apps or just text an agent?",
   "When your agent calls my agent, why would they speak English?",
   "Should an agent sound so human that nobody can tell?"
  ],
  "push": [
   "Name one app on your phone that doesn’t survive.",
   "Does the phone call survive at all?",
   "Would you want your parents to get that call?"
  ],
  "reveal": "2027-01-14",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 80,
  "len": 30,
  "title": "Agents that pay",
  "text": "Agents can now book, buy and send money. Who sets the limits, who is responsible when it goes wrong, and what shops need to change.",
  "host": "martin",
  "ask": [
   "Would you give your agent $10,000 and go to sleep?",
   "When agents do the shopping, what happens to ads?",
   "Should an AI agent have its own bank account?"
  ],
  "push": [
   "What would it have to do first to earn that?",
   "How do you sell to something that never gets bored or tempted?",
   "If it runs up a debt, who goes to court?"
  ],
  "reveal": "2027-01-19",
  "seats": [
   {
    "b": "yc"
   },
   {},
   {
    "b": "yc"
   },
   {}
  ]
 },
 {
  "at": 125,
  "len": 30,
  "title": "Agents on the web",
  "text": "Most websites were built for people. How agents browse, sign in and finish a job on them, and what the web looks like when they do.",
  "host": "nizar",
  "ask": [
   "Is this the last generation of websites built for people?",
   "When most visitors are agents, who pays for the web?",
   "Should a website be allowed to block your agent?"
  ],
  "push": [
   "What is a homepage for when nobody looks at it?",
   "Should agents pay to read, and who sets the price?",
   "It’s acting for you. Is that the same as blocking you?"
  ],
  "reveal": "2027-01-21",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 160,
  "len": 30,
  "title": "Memory and context",
  "text": "A good agent remembers the customer and knows the company. What it should keep, what it should forget, and how to stop it getting facts wrong.",
  "host": "adam",
  "ask": [
   "When you quit your job, who keeps your agent?",
   "Would you let an agent remember everything you’ve ever said?",
   "Is memory the only moat left in AI?"
  ],
  "push": [
   "It learned everything from you, on company time. Does it leave with you?",
   "What would you delete first?",
   "If every model gets equally good, what else is there to own?"
  ],
  "reveal": "2027-01-26",
  "seats": [
   {},
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 195,
  "len": 30,
  "title": "Safety and testing",
  "text": "How to test an agent before customers meet it, limit what it can do, and notice when something changes.",
  "host": "nizar",
  "ask": [
   "Would you let agents run your company for a week while you’re offline?",
   "Can you trust one agent to test another?",
   "What does the first big agent disaster look like?"
  ],
  "push": [
   "What’s the one thing you’d lock before you left?",
   "If they’re both wrong in the same way, who catches it?",
   "What rules show up the week after?"
  ],
  "reveal": "2027-01-28",
  "seats": [
   {
    "b": "a16z"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   }
  ]
 }
];
const OTHER = [
 {
  "at": 0,
  "len": 10,
  "title": "Opening",
  "text": "Welcome, and what to expect from the day."
 },
 {
  "at": 110,
  "len": 15,
  "title": "Break"
 },
 {
  "at": 230,
  "len": 30,
  "title": "Build an agent",
  "text": "A live session from the Orchid team. Make an agent and text it from your own phone."
 },
 {
  "at": 260,
  "len": 10,
  "title": "Closing"
 }
];
const TIERS = [
 {
  "t": "Lead sponsor",
  "d": "One company.",
  "l": [
   "Your logo on the site, every ticket and the live stream",
   "Two minutes in the opening",
   "A seat on a panel that fits"
  ]
 },
 {
  "t": "Panel sponsor",
  "d": "One company for each panel.",
  "l": [
   "Your logo beside the panel, on the site and on screen",
   "An introduction from the host",
   "Your logo on that panel’s video clips"
  ]
 },
 {
  "t": "Community sponsor",
  "d": "For companies that invite their own audience.",
  "l": [
   "Your logo on the site",
   "Your own invitation link and share card",
   "A thank you in the closing"
  ]
 }
];
const FAQ = [
 [
  "Is it free?",
  "Yes. Every ticket is free, including team tickets."
 ],
 [
  "Where does it happen?",
  "Online. We’ll email the link to everyone with a ticket before the day."
 ],
 [
  "Do I have to stay for the whole thing?",
  "No. Each panel is 30 minutes, so you can join for the ones you want."
 ],
 [
  "Can I ask the panel a question?",
  "Yes. Each panel takes questions from people watching. Send yours while it’s on, and the moderator picks."
 ],
 [
  "Will it be recorded?",
  "Yes. Everyone with a ticket gets the recordings."
 ],
 [
  "Can I bring my team?",
  "Yes. Choose how many tickets you need, and we’ll give you a link to send them."
 ],
 [
  "How do I speak?",
  "Tell us which panel fits and what you’d bring to it. The link is at the bottom of the page."
 ]
];
const PROOF = [
 {
  "n": "30M+",
  "t": "views on Orchid’s launch film"
 },
 {
  "n": "1,000+",
  "t": "conference meetings briefed for Vet Intel Co."
 },
 {
  "n": "2×",
  "t": "Veeza AI’s revenue since moving to us"
 },
 {
  "n": "30 min",
  "t": "from setup to a qualified call at Arc"
 }
];
const LOGOS = [
 [
  "Hyperspell",
  "hyperspell.svg",
  6.34065934065934
 ],
 [
  "Coverdash",
  "coverdash.svg",
  6.041666666666667
 ],
 [
  "Supermemory",
  "supermemory.svg",
  7.916666666666667
 ],
 [
  "Clouted",
  "clouted.svg",
  6.382978723404255
 ],
 [
  "Units",
  "units.png",
  3.558333333333333
 ],
 [
  "Vet Intel Co.",
  "vet-intel.svg",
  4.285714285714286
 ],
 [
  "Audubon Schools",
  "audubon-schools.png",
  4.814285714285714
 ],
 [
  "Agentcard",
  "agentcard.svg",
  5.660377358490566
 ],
 [
  "Veeza",
  "veeza.png",
  0.9791666666666666
 ]
];
const TEAM = [
 [
  "Nizar Abi Zaher",
  "CEO, Orchid",
  "nizar",
  "Former Cal.com engineer. Turned down an acquisition offer to join Y Combinator.",
  "nizzyabi"
 ],
 [
  "Adam Wazzan",
  "Co-founder & CTO, Orchid",
  "adam",
  "Senior engineer. Built at Gala Games, a platform with 50,000+ people online at once.",
  "ajxb"
 ],
 [
  "Connor Rose",
  "Head of Growth & Marketing",
  "connor",
  "Founded IRLY, acquired in 2026. 100M+ views across launches and campaigns.",
  ""
 ],
 [
  "Martin McCastle",
  "Growth",
  "martin",
  "Previously at Checkout.com, Grafana Labs and Tesla Autopilot.",
  "martinmccastle"
 ],
 [
  "Michael McBride",
  "Head of Sales",
  "michael",
  "Previously at DoorDash and Okta.",
  "michaelmcbridebusiness"
 ]
];