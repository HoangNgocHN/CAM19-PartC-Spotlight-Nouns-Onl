/**
 * DATA.JS - Sentence Spotlight Game
 * ===================================
 * Nội dung nguyên văn từ slide Sentence Selection.
 * CAM 19 - Test 3.2 - The Global Importance of Wetlands - Paragraph C (Concept Nouns).
 *
 * Mỗi object trong QUESTIONS gồm:
 *   - word:    từ vựng cần học
 *   - def:     định nghĩa tiếng Anh (hiện trong feedback để củng cố nghĩa)
 *   - correct: câu thể hiện ĐÚNG nghĩa từ (đáp án)
 *   - wrongs:  3 câu KHÔNG thể hiện nghĩa từ (đáp án nhiễu)
 */

const QUESTIONS = [
  {
    word: "purpose",
    def: "the reason why you do something (why you do it)",
    correct: "She studies hard to pass the test.",
    wrongs: [
      "He eats lunch at school.",
      "They play football after class.",
      "The room is very quiet."
    ]
  },
  {
    word: "key tools",
    def: "important things you use to do a job (like a pen, computer)",
    correct: "A pen and a book help him study.",
    wrongs: [
      "He runs in the park every day.",
      "The sky is blue today.",
      "She drinks water after class."
    ]
  },
  {
    word: "climate change",
    def: "long-term changes in weather",
    correct: "The weather is getting hotter every year.",
    wrongs: [
      "It rains a little today.",
      "The wind is strong this morning.",
      "The sky is clear and blue."
    ]
  },
  {
    word: "the planet",
    def: "the Earth, the place where we live",
    correct: "We must keep Earth clean.",
    wrongs: [
      "The classroom is very clean.",
      "He plays games at home.",
      "The car is very fast."
    ]
  },
  {
    word: "coastal areas",
    def: "places near the sea",
    correct: "Many people live near the sea.",
    wrongs: [
      "He studies in the library.",
      "The road is very long.",
      "She cooks dinner at home."
    ]
  },
  {
    word: "sea-level rise",
    def: "when the ocean gets higher and covers more land",
    correct: "The sea is getting higher each year.",
    wrongs: [
      "The water is very cold.",
      "The fish swim in the river.",
      "The beach is very beautiful."
    ]
  },
  {
    word: "extreme weather event",
    def: "very strong or unusual weather",
    correct: "There is very heavy rain and strong wind.",
    wrongs: [
      "The sun is bright today.",
      "It rains lightly in the morning.",
      "The sky is blue and clear."
    ]
  },
  {
    word: "hurricanes",
    def: "very strong storms with fast wind and heavy rain",
    correct: "Very strong storms hit the land.",
    wrongs: [
      "The wind is soft and cool.",
      "The rain is light today.",
      "The sky is clear."
    ]
  },
  {
    word: "shelter",
    def: "a safe place to stay or hide (for example - a house, a roof)",
    correct: "People stay inside to be safe from rain.",
    wrongs: [
      "He walks to school every day.",
      "She reads a book quietly.",
      "The dog runs in the park."
    ]
  },
  {
    word: "flooding",
    def: "when too much water covers the land",
    correct: "Water covers the streets after heavy rain.",
    wrongs: [
      "The road is dry and clean.",
      "The sun is very hot today.",
      "The sky is full of stars."
    ]
  },
  {
    word: "storms",
    def: "bad weather with rain, wind, and sometimes thunder",
    correct: "There is strong wind and heavy rain.",
    wrongs: [
      "The weather is calm and nice.",
      "The sky is blue and clear.",
      "The air is cool in the morning."
    ]
  },
  {
    word: "shade",
    def: "a cool, dark place away from the sun (under a tree)",
    correct: "He sits under a tree to stay cool.",
    wrongs: [
      "The sun is very bright.",
      "The sky is clear today.",
      "The road is long and hot."
    ]
  },
  {
    word: "purpose",
    def: "the reason why you do something (why you do it)",
    correct: "She saves money to buy a book.",
    wrongs: [
      "He eats breakfast at 7 a.m.",
      "They watch TV after school.",
      "The room is small and clean."
    ]
  },
  {
    word: "key tools",
    def: "important things you use to do a job (like a pen, computer)",
    correct: "A laptop and a pen help her work.",
    wrongs: [
      "He walks to school every day.",
      "The sky is grey today.",
      "She drinks tea in the morning."
    ]
  },
  {
    word: "climate change",
    def: "long-term changes in weather",
    correct: "Winters are not as cold now.",
    wrongs: [
      "It is sunny this afternoon.",
      "The wind is light today.",
      "The sky is blue and clear."
    ]
  },
  {
    word: "the planet",
    def: "the Earth, the place where we live",
    correct: "We should protect Earth for everyone.",
    wrongs: [
      "The classroom has many desks.",
      "He plays with his friends.",
      "The road is busy today."
    ]
  },
  {
    word: "coastal areas",
    def: "places near the sea",
    correct: "Many houses are near the sea.",
    wrongs: [
      "He studies maths at school.",
      "The road goes through the city.",
      "She cooks dinner every night."
    ]
  },
  {
    word: "sea-level rise",
    def: "when the ocean gets higher and covers more land",
    correct: "The sea moves higher each year.",
    wrongs: [
      "The water is very clean.",
      "Fish swim in the lake.",
      "The beach is quiet today."
    ]
  },
  {
    word: "extreme weather event",
    def: "very strong or unusual weather",
    correct: "Strong wind and heavy rain hit the town.",
    wrongs: [
      "The sun is warm today.",
      "It rains a little in the morning.",
      "The sky is clear and bright."
    ]
  },
  {
    word: "hurricanes",
    def: "very strong storms with fast wind and heavy rain",
    correct: "Very strong winds destroy houses.",
    wrongs: [
      "The wind is soft and cool.",
      "The rain is light and short.",
      "The sky is blue today."
    ]
  },
  {
    word: "shelter",
    def: "a safe place to stay or hide (for example - a house, a roof)",
    correct: "People go inside to stay safe from rain.",
    wrongs: [
      "He rides a bike to school.",
      "She listens to music at home.",
      "The dog sleeps on the floor."
    ]
  },
  {
    word: "flooding",
    def: "when too much water covers the land",
    correct: "Water covers roads after heavy rain.",
    wrongs: [
      "The street is dry and clean.",
      "The sun is bright today.",
      "The sky is full of clouds."
    ]
  },
  {
    word: "storms",
    def: "bad weather with rain, wind, and sometimes thunder",
    correct: "Strong wind and rain hit the city.",
    wrongs: [
      "The weather is calm and quiet.",
      "The sky is clear and blue.",
      "The air is cool in the evening."
    ]
  },
  {
    word: "shade",
    def: "a cool, dark place away from the sun (under a tree)",
    correct: "She sits under a tree to stay cool.",
    wrongs: [
      "The sun is very hot.",
      "The sky is bright today.",
      "The road is long and empty."
    ]
  }
];
