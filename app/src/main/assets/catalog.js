const tutors = [
  {
    "id": "t1",
    "name": "Mira Patel",
    "subject": "Mathematics",
    "language": "English",
    "rate": 24,
    "modes": [
      "Online",
      "Studio"
    ],
    "slots": [
      [
        "Mon",
        960,
        1080
      ],
      [
        "Sat",
        600,
        720
      ]
    ],
    "bio": "Algebra through diagrams and worked examples."
  },
  {
    "id": "t2",
    "name": "Leo Brooks",
    "subject": "Physics",
    "language": "English",
    "rate": 28,
    "modes": [
      "Online"
    ],
    "slots": [
      [
        "Tue",
        900,
        1080
      ],
      [
        "Sat",
        540,
        660
      ]
    ],
    "bio": "Mechanics, circuits and exam problem-solving."
  },
  {
    "id": "t3",
    "name": "Ines Soto",
    "subject": "Mathematics",
    "language": "Spanish",
    "rate": 20,
    "modes": [
      "Online"
    ],
    "slots": [
      [
        "Mon",
        990,
        1110
      ],
      [
        "Wed",
        900,
        1020
      ]
    ],
    "bio": "Patient support with geometry and algebra."
  },
  {
    "id": "t4",
    "name": "Dev Shah",
    "subject": "Computing",
    "language": "English",
    "rate": 26,
    "modes": [
      "Studio"
    ],
    "slots": [
      [
        "Wed",
        900,
        1080
      ],
      [
        "Sat",
        600,
        780
      ]
    ],
    "bio": "Build small programs and debug them together."
  },
  {
    "id": "t5",
    "name": "Nora Kim",
    "subject": "Physics",
    "language": "English",
    "rate": 22,
    "modes": [
      "Studio",
      "Online"
    ],
    "slots": [
      [
        "Tue",
        960,
        1020
      ],
      [
        "Fri",
        900,
        1050
      ]
    ],
    "bio": "Hands-on introductions to forces and energy."
  },
  {
    "id": "t6",
    "name": "Ada Moss",
    "subject": "Computing",
    "language": "English",
    "rate": 30,
    "modes": [
      "Online"
    ],
    "slots": [
      [
        "Mon",
        960,
        1140
      ],
      [
        "Fri",
        900,
        1080
      ]
    ],
    "bio": "Programming fundamentals and project feedback."
  },
  {
    "id": "t7",
    "name": "Alba Ruiz",
    "subject": "Mathematics",
    "language": "Spanish",
    "rate": 18,
    "modes": [
      "Studio"
    ],
    "slots": [
      [
        "Sat",
        540,
        720
      ]
    ],
    "bio": "Foundations, fractions and practical exercises."
  },
  {
    "id": "t8",
    "name": "Sam Bell",
    "subject": "Mathematics",
    "language": "English",
    "rate": 32,
    "modes": [
      "Online"
    ],
    "slots": [
      [
        "Mon",
        900,
        990
      ],
      [
        "Fri",
        960,
        1080
      ]
    ],
    "bio": "Extension problems for curious learners."
  }
];
if(typeof module !== "undefined") module.exports=tutors;
