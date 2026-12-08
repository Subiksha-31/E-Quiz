const questions = {

  java: [

    {
      id: 1,
      question: "Which keyword is used to create an object in Java?",
      options: ["class", "object", "new", "this"],
      answer: "new",
    },

    {
      id: 2,
      question: "Which method is the entry point of a Java program?",
      options: ["start()", "main()", "run()", "init()"],
      answer: "main()",
    },

    {
      id: 3,
      question: "Which of the following is not a primitive data type?",
      options: ["int", "char", "String", "boolean"],
      answer: "String",
    },

    {
      id: 4,
      question: "Which keyword is used for inheritance in Java?",
      options: ["extends", "implements", "inherits", "super"],
      answer: "extends",
    },

    {
      id: 5,
      question: "Which operator compares two values?",
      options: ["=", "==", "!=", "+"],
      answer: "==",
    },

    {
      id: 6,
      question: "Which loop executes at least once?",
      options: ["for", "while", "do-while", "foreach"],
      answer: "do-while",
    },

    {
      id: 7,
      question: "Java source code is compiled into?",
      options: [
        "Machine Code",
        "Bytecode",
        "Assembly",
        "Binary"
      ],
      answer: "Bytecode",
    },

    {
      id: 8,
      question: "Which package is automatically imported?",
      options: [
        "java.util",
        "java.io",
        "java.lang",
        "java.sql"
      ],
      answer: "java.lang",
    },

    {
      id: 9,
      question: "Which keyword is used to declare a constant?",
      options: [
        "const",
        "fixed",
        "static",
        "final"
      ],
      answer: "final",
    },

    {
      id: 10,
      question: "Which symbol is used to access object members?",
      options: [
        ".",
        "::",
        "->",
        ":"
      ],
      answer: ".",
    }

  ],

  sql: [
  {
    id: 1,
    question: "Which SQL command is used to retrieve data?",
    options: ["GET", "SELECT", "SHOW", "DISPLAY"],
    answer: "SELECT",
  },
  {
    id: 2,
    question: "Which command is used to insert a new record?",
    options: ["ADD", "INSERT", "CREATE", "UPDATE"],
    answer: "INSERT",
  },
  {
    id: 3,
    question: "Which clause filters rows?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "LIMIT"],
    answer: "WHERE",
  },
  {
    id: 4,
    question: "Which command removes a table?",
    options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
    answer: "DROP",
  },
  {
    id: 5,
    question: "Primary Key is...",
    options: [
      "Duplicate",
      "Unique",
      "Nullable",
      "Optional"
    ],
    answer: "Unique",
  },
  {
    id: 6,
    question: "Which command changes existing data?",
    options: ["MODIFY", "UPDATE", "CHANGE", "ALTER"],
    answer: "UPDATE",
  },
  {
    id: 7,
    question: "Which keyword sorts records?",
    options: ["SORT", "ORDER BY", "GROUP BY", "WHERE"],
    answer: "ORDER BY",
  },
  {
    id: 8,
    question: "SQL stands for...",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Standard Query Logic",
      "System Query Language"
    ],
    answer: "Structured Query Language",
  },
  {
    id: 9,
    question: "Which function counts rows?",
    options: ["SUM()", "COUNT()", "TOTAL()", "AVG()"],
    answer: "COUNT()",
  },
  {
    id: 10,
    question: "Which operator searches for a pattern?",
    options: ["LIKE", "MATCH", "IN", "="],
    answer: "LIKE",
  }
],

html: [
  {
    id: 1,
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    id: 2,
    question: "Which tag creates a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>",
  },
  {
    id: 3,
    question: "Which tag displays an image?",
    options: ["<img>", "<image>", "<picture>", "<src>"],
    answer: "<img>",
  },
  {
    id: 4,
    question: "Which tag creates a paragraph?",
    options: ["<para>", "<p>", "<text>", "<pg>"],
    answer: "<p>",
  },
  {
    id: 5,
    question: "Largest heading tag?",
    options: ["<h6>", "<h3>", "<head>", "<h1>"],
    answer: "<h1>",
  },
  {
    id: 6,
    question: "Which tag creates a line break?",
    options: ["<break>", "<br>", "<lb>", "<hr>"],
    answer: "<br>",
  },
  {
    id: 7,
    question: "HTML is a...",
    options: [
      "Programming Language",
      "Markup Language",
      "Database",
      "Operating System"
    ],
    answer: "Markup Language",
  },
  {
    id: 8,
    question: "Which tag creates a table?",
    options: ["<table>", "<tr>", "<td>", "<tab>"],
    answer: "<table>",
  },
  {
    id: 9,
    question: "Which tag creates a form?",
    options: ["<input>", "<form>", "<label>", "<button>"],
    answer: "<form>",
  },
  {
    id: 10,
    question: "HTML file extension?",
    options: [".html", ".ht", ".web", ".xml"],
    answer: ".html",
  }
],

css: [
  {
    id: 1,
    question: "CSS stands for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Color Style Sheets"
    ],
    answer: "Cascading Style Sheets",
  },
  {
    id: 2,
    question: "Which property changes text color?",
    options: ["font-color", "text-color", "color", "background"],
    answer: "color",
  },
  {
    id: 3,
    question: "Which property changes background color?",
    options: ["bgcolor", "background-color", "background", "color"],
    answer: "background-color",
  },
  {
    id: 4,
    question: "Which property makes text bold?",
    options: ["font-style", "font-weight", "text-bold", "bold"],
    answer: "font-weight",
  },
  {
    id: 5,
    question: "Which property changes font size?",
    options: ["font-size", "text-size", "size", "font"],
    answer: "font-size",
  },
  {
    id: 6,
    question: "Which symbol selects a class?",
    options: [".", "#", "*", ":"],
    answer: ".",
  },
  {
    id: 7,
    question: "Which symbol selects an id?",
    options: ["#", ".", "@", "&"],
    answer: "#",
  },
  {
    id: 8,
    question: "CSS is used for?",
    options: ["Styling", "Programming", "Database", "Server"],
    answer: "Styling",
  },
  {
    id: 9,
    question: "Which property adds space inside an element?",
    options: ["margin", "padding", "spacing", "gap"],
    answer: "padding",
  },
  {
    id: 10,
    question: "Which property adds space outside an element?",
    options: ["padding", "margin", "gap", "space"],
    answer: "margin",
  }
],

javascript: [
  {
    id: 1,
    question: "Which keyword declares a variable?",
    options: ["int", "var", "define", "create"],
    answer: "var",
  },
  {
    id: 2,
    question: "Which keyword is recommended for constants?",
    options: ["let", "const", "var", "final"],
    answer: "const",
  },
  {
    id: 3,
    question: "Which function prints in the browser console?",
    options: ["print()", "console.log()", "echo()", "display()"],
    answer: "console.log()",
  },
  {
    id: 4,
    question: "JavaScript is mainly used for?",
    options: [
      "Styling",
      "Web Interactivity",
      "Database",
      "Operating System"
    ],
    answer: "Web Interactivity",
  },
  {
    id: 5,
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: "Netscape",
  },
  {
    id: 6,
    question: "Which operator checks strict equality?",
    options: ["=", "==", "===", "!="],
    answer: "===",
  },
  {
    id: 7,
    question: "Which loop repeats while a condition is true?",
    options: ["while", "switch", "if", "case"],
    answer: "while",
  },
  {
    id: 8,
    question: "DOM stands for?",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Display Object Model",
      "Document Oriented Model"
    ],
    answer: "Document Object Model",
  },
  {
    id: 9,
    question: "React is written using?",
    options: ["Java", "Python", "JavaScript", "C++"],
    answer: "JavaScript",
  },
  {
    id: 10,
    question: "Which keyword declares a block-scoped variable?",
    options: ["let", "goto", "dim", "public"],
    answer: "let",
  }
],

aptitude: [
  {
    id: 1,
    question: "25 × 4 = ?",
    options: ["100", "90", "80", "120"],
    answer: "100",
  },
  {
    id: 2,
    question: "Square root of 144?",
    options: ["10", "11", "12", "13"],
    answer: "12",
  },
  {
    id: 3,
    question: "15% of 200 = ?",
    options: ["20", "25", "30", "35"],
    answer: "30",
  },
  {
    id: 4,
    question: "If A=1, B=2, C=?",
    options: ["2", "3", "4", "5"],
    answer: "3",
  },
  {
    id: 5,
    question: "10 + 20 × 2 = ?",
    options: ["60", "50", "40", "30"],
    answer: "50",
  },
  {
    id: 6,
    question: "Which number is prime?",
    options: ["9", "15", "17", "21"],
    answer: "17",
  },
  {
    id: 7,
    question: "100 ÷ 5 = ?",
    options: ["10", "20", "25", "15"],
    answer: "20",
  },
  {
    id: 8,
    question: "Next number: 2,4,6,8,?",
    options: ["9", "10", "12", "11"],
    answer: "10",
  },
  {
    id: 9,
    question: "50% of 80 = ?",
    options: ["30", "40", "50", "60"],
    answer: "40",
  },
  {
    id: 10,
    question: "Largest number?",
    options: ["56", "98", "75", "89"],
    answer: "98",
  }
]


};

export default questions;