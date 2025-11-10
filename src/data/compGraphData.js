// COMPLETE BANGLADESH HIGHER MATH KNOWLEDGE GRAPH DATA
const bangladeshMathKnowledgeGraph = {
  
  metadata: {
    curriculum: "Bangladesh National Curriculum",
    subject: "Higher Mathematics",
    board: "All Education Boards of Bangladesh",
    version: "2.0",
    lastUpdated: "2024",
    languages: ["English", "Bangla"]
  },
  
  // SSC LEVEL (Class 9-10)
  ssc: {
    chapters: [
      {
        id: "ssc_ch1",
        number: 1,
        titleEnglish: "Set, Relation and Function",
        titleBangla: "সেট, সম্পর্ক ও ফাংশন",
        difficulty: "basic",
        
        topics: [
          {
            id: "ssc_ch1_t1",
            titleEnglish: "Set Theory Fundamentals",
            titleBangla: "সেট তত্ত্বের মৌলিক ধারণা",
            // ... (detailed content as shown above)
          },
          {
            id: "ssc_ch1_t2",
            titleEnglish: "Functions",
            titleBangla: "ফাংশন",
            // ... (detailed content)
          }
        ]
      },
      
      {
        id: "ssc_ch2",
        number: 2,
        titleEnglish: "Algebraic Expressions",
        titleBangla: "বীজগাণিতিক রাশি",
        difficulty: "basic",
        
        topics: [
          {
            id: "ssc_ch2_t1",
            titleEnglish: "Polynomials",
            titleBangla: "বহুপদী",
            
            content: {
              descriptionEnglish: "A polynomial is an algebraic expression consisting of variables and coefficients",
              descriptionBangla: "বহুপদী হলো চলক এবং সহগ নিয়ে গঠিত একটি বীজগাণিতিক রাশি",
              
              mathematicalTerms: [
                {
                  termEnglish: "Polynomial",
                  termBangla: "বহুপদী",
                  symbol: "P(x)",
                  definition: {
                    english: "An expression of the form: aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀",
                    bangla: "aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀ আকারের রাশি"
                  }
                },
                {
                  termEnglish: "Degree",
                  termBangla: "ঘাত",
                  symbol: "deg(P)",
                  definition: {
                    english: "The highest power of the variable in a polynomial",
                    bangla: "বহুপদীতে চলকের সর্বোচ্চ ঘাত"
                  }
                },
                {
                  termEnglish: "Coefficient",
                  termBangla: "সহগ",
                  symbol: "a, b, c, ...",
                  definition: {
                    english: "The numerical factor of a term",
                    bangla: "একটি পদের সংখ্যাসূচক গুণনীয়ক"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Factor Theorem",
                  latex: "\\text{If } P(a) = 0, \\text{ then } (x-a) \\text{ is a factor of } P(x)",
                  unicode: "If P(a) = 0, then (x-a) is a factor of P(x)",
                  description: {
                    english: "Used to find factors of polynomials",
                    bangla: "বহুপদীর উৎপাদক নির্ণয়ে ব্যবহৃত হয়"
                  }
                },
                {
                  name: "Remainder Theorem",
                  latex: "\\text{When } P(x) \\text{ is divided by } (x-a), \\text{ remainder is } P(a)",
                  unicode: "When P(x) is divided by (x-a), remainder is P(a)",
                  description: {
                    english: "Used to find remainder without actual division",
                    bangla: "প্রকৃত ভাগ ছাড়াই ভাগশেষ নির্ণয়ে ব্যবহৃত"
                  }
                }
              ],
              
              keySummary: {
                english: [
                  "Polynomials are algebraic expressions with variables and coefficients",
                  "Degree is the highest power of the variable",
                  "Factor theorem helps find factors",
                  "Remainder theorem helps find remainders"
                ],
                bangla: [
                  "বহুপদী হলো চলক ও সহগ সম্বলিত বীজগাণিতিক রাশি",
                  "ঘাত হলো চলকের সর্বোচ্চ সূচক",
                  "উৎপাদক উপপাদ্য উৎপাদক নির্ণয়ে সাহায্য করে",
                  "ভাগশেষ উপপাদ্য ভাগশেষ নির্ণয়ে সাহায্য করে"
                ]
              }
            },
            
            connections: {
              prerequisites: ["ssc_ch1_t1"],
              nextTopics: ["ssc_ch2_t2", "ssc_ch5_t1"],
              relatedTopics: ["hsc2_ch4_t1"]
            }
          }
        ]
      },
      
      // Additional SSC Chapters (3-14) would follow similar structure
      {
        id: "ssc_ch3",
        number: 3,
        titleEnglish: "Geometry",
        titleBangla: "জ্যামিতি",
        difficulty: "intermediate"
      },
      {
        id: "ssc_ch8",
        number: 8,
        titleEnglish: "Trigonometry",
        titleBangla: "ত্রিকোণমিতি",
        difficulty: "intermediate"
      },
      {
        id: "ssc_ch11",
        number: 11,
        titleEnglish: "Coordinate Geometry",
        titleBangla: "স্থানাঙ্ক জ্যামিতি",
        difficulty: "intermediate"
      },
      {
        id: "ssc_ch14",
        number: 14,
        titleEnglish: "Probability",
        titleBangla: "সম্ভাবনা",
        difficulty: "intermediate"
      }
    ]
  },
  
  // HSC LEVEL - 1ST PAPER
  hsc_first_paper: {
    chapters: [
      {
        id: "hsc1_ch1",
        number: 1,
        titleEnglish: "Matrix and Determinant",
        titleBangla: "ম্যাট্রিক্স ও নির্ণায়ক",
        difficulty: "intermediate",
        // (Full content as shown earlier)
      },
      
      {
        id: "hsc1_ch2",
        number: 2,
        titleEnglish: "Vectors",
        titleBangla: "ভেক্টর",
        difficulty: "intermediate",
        
        topics: [
          {
            id: "hsc1_ch2_t1",
            titleEnglish: "Vector Fundamentals",
            titleBangla: "ভেক্টরের মৌলিক ধারণা",
            
            content: {
              descriptionEnglish: "A vector is a quantity having both magnitude and direction",
              descriptionBangla: "ভেক্টর হলো একটি রাশি যার মান এবং দিক উভয়ই আছে",
              
              mathematicalTerms: [
                {
                  termEnglish: "Vector",
                  termBangla: "ভেক্টর",
                  symbol: "→a or a⃗",
                  definition: {
                    english: "A quantity with both magnitude and direction",
                    bangla: "মান ও দিক উভয় বিশিষ্ট রাশি"
                  }
                },
                {
                  termEnglish: "Scalar",
                  termBangla: "স্কেলার",
                  symbol: "a, b, c",
                  definition: {
                    english: "A quantity with magnitude only",
                    bangla: "শুধুমাত্র মান বিশিষ্ট রাশি"
                  }
                },
                {
                  termEnglish: "Unit Vector",
                  termBangla: "একক ভেক্টর",
                  symbol: "â",
                  definition: {
                    english: "A vector with magnitude 1",
                    bangla: "মান 1 বিশিষ্ট ভেক্টর"
                  }
                },
                {
                  termEnglish: "Position Vector",
                  termBangla: "অবস্থান ভেক্টর",
                  symbol: "→r",
                  definition: {
                    english: "Vector from origin to a point",
                    bangla: "মূলবিন্দু থেকে একটি বিন্দু পর্যন্ত ভেক্টর"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Magnitude of Vector",
                  latex: "|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}",
                  unicode: "|a⃗| = √(aₓ² + aᵧ² + a_z²)",
                  description: {
                    english: "The length or magnitude of a vector in 3D",
                    bangla: "ত্রিমাত্রিক ভেক্টরের দৈর্ঘ্য বা মান"
                  }
                },
                {
                  name: "Dot Product",
                  latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta",
                  unicode: "a⃗ · b⃗ = |a⃗||b⃗|cosθ",
                  description: {
                    english: "Scalar product of two vectors",
                    bangla: "দুটি ভেক্টরের স্কেলার গুণফল"
                  }
                },
                {
                  name: "Cross Product",
                  latex: "|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta",
                  unicode: "|a⃗ × b⃗| = |a⃗||b⃗|sinθ",
                  description: {
                    english: "Vector product resulting in a perpendicular vector",
                    bangla: "ভেক্টর গুণফল যা লম্ব ভেক্টর তৈরি করে"
                  }
                }
              ],
              
              keySummary: {
                english: [
                  "Vectors have both magnitude and direction",
                  "Scalars have only magnitude",
                  "Dot product gives a scalar",
                  "Cross product gives a vector",
                  "Unit vector has magnitude 1"
                ],
                bangla: [
                  "ভেক্টরের মান ও দিক উভয়ই আছে",
                  "স্কেলারের শুধু মান আছে",
                  "ডট গুণফল একটি স্কেলার দেয়",
                  "ক্রস গুণফল একটি ভেক্টর দেয়",
                  "একক ভেক্টরের মান 1"
                ]
              }
            },
            
            connections: {
              prerequisites: ["ssc_ch11_t1", "ssc_ch12_t1"],
              nextTopics: ["hsc1_ch2_t2", "hsc1_ch3_t1"],
              applications: ["hsc2_ch8_t1", "hsc2_ch9_t1"]
            }
          }
        ]
      },
      
      {
        id: "hsc1_ch9",
        number: 9,
        titleEnglish: "Differentiation",
        titleBangla: "অন্তরীকরণ",
        difficulty: "advanced",
        
        topics: [
          {
            id: "hsc1_ch9_t1",
            titleEnglish: "Limits and Continuity",
            titleBangla: "সীমা ও অবিচ্ছিন্নতা",
            
            content: {
              descriptionEnglish: "Limits describe the behavior of functions as they approach a particular point",
              descriptionBangla: "সীমা বর্ণনা করে একটি ফাংশন কোনো নির্দিষ্ট বিন্দুর কাছাকাছি যাওয়ার সময় এর আচরণ",
              
              mathematicalTerms: [
                {
                  termEnglish: "Limit",
                  termBangla: "সীমা",
                  symbol: "lim",
                  definition: {
                    english: "The value that a function approaches as the input approaches some value",
                    bangla: "ইনপুট কোনো মানের কাছাকাছি যাওয়ার সময় ফাংশন যে মানের কাছে পৌঁছায়"
                  }
                },
                {
                  termEnglish: "Continuity",
                  termBangla: "অবিচ্ছিন্নতা",
                  symbol: "continuous",
                  definition: {
                    english: "A function is continuous if there are no breaks, jumps, or holes in its graph",
                    bangla: "একটি ফাংশন অবিচ্ছিন্ন যদি এর গ্রাফে কোনো বিরতি, লাফ বা গর্ত না থাকে"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Limit Definition",
                  latex: "\\lim_{x \\to a} f(x) = L",
                  unicode: "lim(x→a) f(x) = L",
                  description: {
                    english: "As x approaches a, f(x) approaches L",
                    bangla: "x যখন a এর কাছে যায়, f(x) তখন L এর কাছে যায়"
                  }
                },
                {
                  name: "Important Limit",
                  latex: "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1",
                  unicode: "lim(x→0) (sin x)/x = 1",
                  description: {
                    english: "Standard trigonometric limit",
                    bangla: "প্রমিত ত্রিকোণমিতিক সীমা"
                  }
                }
              ],
              
              examImportance: {
                frequency: "very_high",
                marks: "10-15 marks",
                boards: ["Dhaka", "Rajshahi", "Cumilla", "Chittagong", "Sylhet"]
              }
            }
          }
        ]
      }
    ]
  },
  
  // HSC LEVEL - 2ND PAPER
  hsc_second_paper: {
    chapters: [
      {
        id: "hsc2_ch3",
        number: 3,
        titleEnglish: "Complex Numbers",
        titleBangla: "জটিল সংখ্যা",
        difficulty: "advanced",
        
        topics: [
          {
            id: "hsc2_ch3_t1",
            titleEnglish: "Complex Number Fundamentals",
            titleBangla: "জটিল সংখ্যার মৌলিক ধারণা",
            
            content: {
              descriptionEnglish: "Complex numbers extend the real number system to solve equations like x² + 1 = 0",
              descriptionBangla: "জটিল সংখ্যা বাস্তব সংখ্যা পদ্ধতিকে সম্প্রসারিত করে যাতে x² + 1 = 0 এর মতো সমীকরণ সমাধান করা যায়",
              
              prerequisites: [
                {
                  id: "ssc_ch2_t1",
                  titleEnglish: "Algebraic Expressions",
                  titleBangla: "বীজগাণিতিক রাশি",
                  importance: "essential"
                },
                {
                  id: "hsc1_ch2_t1",
                  titleEnglish: "Vectors",
                  titleBangla: "ভেক্টর",
                  importance: "recommended"
                }
              ],
              
              mathematicalTerms: [
                {
                  termEnglish: "Complex Number",
                  termBangla: "জটিল সংখ্যা",
                  symbol: "z = a + bi",
                  definition: {
                    english: "A number of the form a + bi where a, b are real and i² = -1",
                    bangla: "a + bi আকারের সংখ্যা যেখানে a, b বাস্তব এবং i² = -1"
                  }
                },
                {
                  termEnglish: "Real Part",
                  termBangla: "বাস্তব অংশ",
                  symbol: "Re(z)",
                  definition: {
                    english: "The real component 'a' in z = a + bi",
                    bangla: "z = a + bi তে বাস্তব অংশ 'a'"
                  }
                },
                {
                  termEnglish: "Imaginary Part",
                  termBangla: "কাল্পনিক অংশ",
                  symbol: "Im(z)",
                  definition: {
                    english: "The imaginary component 'b' in z = a + bi",
                    bangla: "z = a + bi তে কাল্পনিক অংশ 'b'"
                  }
                },
                {
                  termEnglish: "Modulus",
                  termBangla: "পরমমান",
                  symbol: "|z|",
                  definition: {
                    english: "The distance from origin in complex plane: |z| = √(a² + b²)",
                    bangla: "জটিল সমতলে মূলবিন্দু থেকে দূরত্ব: |z| = √(a² + b²)"
                  }
                },
                {
                  termEnglish: "Argument",
                  termBangla: "নত",
                  symbol: "arg(z) or θ",
                  definition: {
                    english: "The angle made with positive real axis: θ = tan⁻¹(b/a)",
                    bangla: "ধনাত্মক বাস্তব অক্ষের সাথে কোণ: θ = tan⁻¹(b/a)"
                  }
                },
                {
                  termEnglish: "Conjugate",
                  termBangla: "অনুবন্ধী",
                  symbol: "z̄ or z*",
                  definition: {
                    english: "If z = a + bi, then conjugate z̄ = a - bi",
                    bangla: "যদি z = a + bi হয়, তাহলে অনুবন্ধী z̄ = a - bi"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Modulus Formula",
                  latex: "|z| = \\sqrt{a^2 + b^2}",
                  unicode: "|z| = √(a² + b²)",
                  description: {
                    english: "Distance from origin for z = a + bi",
                    bangla: "z = a + bi এর জন্য মূলবিন্দু থেকে দূরত্ব"
                  },
                  variables: [
                    { symbol: "a", meaning: "real part", bangla: "বাস্তব অংশ" },
                    { symbol: "b", meaning: "imaginary part", bangla: "কাল্পনিক অংশ" }
                  ]
                },
                {
                  name: "Argument Formula",
                  latex: "\\arg(z) = \\tan^{-1}\\left(\\frac{b}{a}\\right)",
                  unicode: "arg(z) = tan⁻¹(b/a)",
                  description: {
                    english: "Principal argument in the range (-π, π]",
                    bangla: "(-π, π] সীমায় মুখ্য নত"
                  }
                },
                {
                  name: "Polar Form",
                  latex: "z = r(\\cos\\theta + i\\sin\\theta) = r\\,\\text{cis}\\,\\theta",
                  unicode: "z = r(cosθ + i sinθ) = r cis θ",
                  description: {
                    english: "Polar representation where r = |z| and θ = arg(z)",
                    bangla: "পোলার রূপ যেখানে r = |z| এবং θ = arg(z)"
                  }
                },
                {
                  name: "Euler's Formula",
                  latex: "e^{i\\theta} = \\cos\\theta + i\\sin\\theta",
                  unicode: "e^(iθ) = cosθ + i sinθ",
                  description: {
                    english: "Connects exponential and trigonometric functions",
                    bangla: "সূচকীয় এবং ত্রিকোণমিতিক ফাংশনকে সংযুক্ত করে"
                  }
                },
                {
                  name: "De Moivre's Theorem",
                  latex: "(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)",
                  unicode: "(cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ)",
                  description: {
                    english: "Used for finding powers and roots of complex numbers",
                    bangla: "জটিল সংখ্যার ঘাত এবং মূল নির্ণয়ে ব্যবহৃত"
                  }
                },
                {
                  name: "Properties of Conjugate",
                  latex: "z \\cdot \\bar{z} = |z|^2",
                  unicode: "z · z̄ = |z|²",
                  description: {
                    english: "Product of complex number and its conjugate equals modulus squared",
                    bangla: "জটিল সংখ্যা এবং এর অনুবন্ধীর গুণফল পরমমানের বর্গের সমান"
                  }
                }
              ],
              
              examples: [
                {
                  type: "worked_example",
                  difficulty: "easy",
                  questionEnglish: "Find the modulus and argument of z = 3 + 4i",
                  questionBangla: "z = 3 + 4i এর পরমমান এবং নত নির্ণয় কর",
                  solution: {
                    steps: [
                      {
                        stepNumber: 1,
                        descriptionEnglish: "Find modulus using formula |z| = √(a² + b²)",
                        descriptionBangla: "সূত্র |z| = √(a² + b²) ব্যবহার করে পরমমান নির্ণয় কর",
                        calculation: "|z| = √(3² + 4²) = √(9 + 16) = √25 = 5"
                      },
                      {
                        stepNumber: 2,
                        descriptionEnglish: "Find argument using tan⁻¹(b/a)",
                        descriptionBangla: "tan⁻¹(b/a) ব্যবহার করে নত নির্ণয় কর",
                        calculation: "θ = tan⁻¹(4/3) ≈ 0.927 radians or 53.13°"
                      },
                      {
                        stepNumber: 3,
                        descriptionEnglish: "Since both a and b are positive, z is in first quadrant",
                        descriptionBangla: "যেহেতু a এবং b উভয়ই ধনাত্মক, z প্রথম চতুর্ভাগে আছে",
                        calculation: "arg(z) = 0.927 radians (no adjustment needed)"
                      }
                    ],
                    answerEnglish: "|z| = 5, arg(z) ≈ 0.927 radians or 53.13°",
                    answerBangla: "|z| = 5, arg(z) ≈ 0.927 রেডিয়ান বা 53.13°"
                  }
                },
                {
                  type: "worked_example",
                  difficulty: "medium",
                  questionEnglish: "Express z = 1 + i in polar form",
                  questionBangla: "z = 1 + i কে পোলার রূপে প্রকাশ কর",
                  solution: {
                    steps: [
                      {
                        stepNumber: 1,
                        descriptionEnglish: "Find modulus",
                        descriptionBangla: "পরমমান নির্ণয় কর",
                        calculation: "|z| = √(1² + 1²) = √2"
                      },
                      {
                        stepNumber: 2,
                        descriptionEnglish: "Find argument",
                        descriptionBangla: "নত নির্ণয় কর",
                        calculation: "θ = tan⁻¹(1/1) = π/4"
                      },
                      {
                        stepNumber: 3,
                        descriptionEnglish: "Write in polar form: z = r(cosθ + i sinθ)",
                        descriptionBangla: "পোলার রূপে লেখ: z = r(cosθ + i sinθ)",
                        calculation: "z = √2(cos(π/4) + i sin(π/4))"
                      }
                    ],
                    answerEnglish: "z = √2(cos(π/4) + i sin(π/4)) = √2 cis(π/4)",
                    answerBangla: "z = √2(cos(π/4) + i sin(π/4)) = √2 cis(π/4)"
                  }
                },
                {
                  type: "practice_question",
                  difficulty: "hard",
                  questionEnglish: "Find all cube roots of unity and show them on Argand diagram",
                  questionBangla: "এককের সকল ঘনমূল নির্ণয় কর এবং আর্গান্ড চিত্রে দেখাও",
                  solution: {
                    steps: [
                      {
                        stepNumber: 1,
                        descriptionEnglish: "We need to solve z³ = 1. Write 1 in polar form",
                        descriptionBangla: "আমাদের z³ = 1 সমাধান করতে হবে। 1 কে পোলার রূপে লিখি",
                        calculation: "1 = cos(0) + i sin(0) = cis(0)"
                      },
                      {
                        stepNumber: 2,
                        descriptionEnglish: "General solution: z = cis(2πk/3) for k = 0, 1, 2",
                        descriptionBangla: "সাধারণ সমাধান: z = cis(2πk/3) যেখানে k = 0, 1, 2",
                        calculation: "For k=0: z₁ = cis(0) = 1\nFor k=1: z₂ = cis(2π/3)\nFor k=2: z₃ = cis(4π/3)"
                      },
                      {
                        stepNumber: 3,
                        descriptionEnglish: "Convert to rectangular form",
                        descriptionBangla: "আয়তাকার রূপে রূপান্তর কর",
                        calculation: "z₁ = 1\nz₂ = -1/2 + i√3/2\nz₃ = -1/2 - i√3/2"
                      },
                      {
                        stepNumber: 4,
                        descriptionEnglish: "These three roots are equally spaced 120° apart on unit circle",
                        descriptionBangla: "এই তিনটি মূল একক বৃত্তে 120° ব্যবধানে সমান দূরত্বে অবস্থিত",
                        calculation: "ω = z₂ = e^(i2π/3) is the primitive cube root"
                      }
                    ],
                    answerEnglish: "The cube roots of unity are: 1, ω = -1/2 + i√3/2, ω² = -1/2 - i√3/2, where 1 + ω + ω² = 0",
                    answerBangla: "এককের ঘনমূল হলো: 1, ω = -1/2 + i√3/2, ω² = -1/2 - i√3/2, যেখানে 1 + ω + ω² = 0"
                  }
                }
              ],
              
              keySummary: {
                english: [
                  "Complex numbers: z = a + bi where i² = -1",
                  "Modulus (magnitude): |z| = √(a² + b²)",
                  "Argument (angle): arg(z) = tan⁻¹(b/a)",
                  "Polar form: z = r(cosθ + i sinθ) = r cis θ",
                  "De Moivre's Theorem for powers and roots",
                  "Conjugate: z̄ = a - bi, and z·z̄ = |z|²",
                  "Cube roots of unity: 1, ω, ω² where ω = e^(i2π/3)"
                ],
                bangla: [
                  "জটিল সংখ্যা: z = a + bi যেখানে i² = -1",
                  "পরমমান (মাত্রা): |z| = √(a² + b²)",
                  "নত (কোণ): arg(z) = tan⁻¹(b/a)",
                  "পোলার রূপ: z = r(cosθ + i sinθ) = r cis θ",
                  "ঘাত ও মূলের জন্য দি ময়েভ্র উপপাদ্য",
                  "অনুবন্ধী: z̄ = a - bi, এবং z·z̄ = |z|²",
                  "এককের ঘনমূল: 1, ω, ω² যেখানে ω = e^(i2π/3)"
                ]
              },
              
              examImportance: {
                frequency: "very_high",
                marks: "12-16 marks typically",
                boards: ["All Bangladesh Education Boards"]
              }
            },
            
            connections: {
              prerequisites: ["ssc_ch2_t1", "ssc_ch8_t1", "hsc1_ch2_t1"],
              nextTopics: ["hsc2_ch3_t2", "hsc2_ch4_t1"],
              relatedTopics: ["hsc1_ch6_t1", "hsc2_ch7_t1"],
              applications: ["hsc2_ch4_t2", "hsc2_ch5_t1"]
            }
          }
        ]
      },
      
      {
        id: "hsc2_ch6",
        number: 6,
        titleEnglish: "Conic Sections",
        titleBangla: "কনিক",
        difficulty: "advanced",
        
        topics: [
          {
            id: "hsc2_ch6_t1",
            titleEnglish: "Introduction to Conics",
            titleBangla: "কনিকের ভূমিকা",
            
            content: {
              descriptionEnglish: "Conic sections are curves obtained by intersecting a plane with a double cone",
              descriptionBangla: "কনিক অংশ হলো একটি সমতল দ্বারা দ্বৈত শঙ্কু ছেদ করে প্রাপ্ত বক্ররেখা",
              
              subTopics: [
                { id: "hsc2_ch6_t1_st1", titleEnglish: "Parabola", titleBangla: "পরাবৃত্ত" },
                { id: "hsc2_ch6_t1_st2", titleEnglish: "Ellipse", titleBangla: "উপবৃত্ত" },
                { id: "hsc2_ch6_t1_st3", titleEnglish: "Hyperbola", titleBangla: "অধিবৃত্ত" },
                { id: "hsc2_ch6_t1_st4", titleEnglish: "Circle", titleBangla: "বৃত্ত" }
              ],
              
              mathematicalTerms: [
                {
                  termEnglish: "Conic Section",
                  termBangla: "কনিক অংশ",
                  symbol: "Ax² + Bxy + Cy² + Dx + Ey + F = 0",
                  definition: {
                    english: "Curve formed by intersection of a plane and a double cone",
                    bangla: "একটি সমতল এবং দ্বৈত শঙ্কুর ছেদে গঠিত বক্ররেখা"
                  }
                },
                {
                  termEnglish: "Focus",
                  termBangla: "উপকেন্দ্র",
                  symbol: "F",
                  definition: {
                    english: "A fixed point used in the definition of a conic",
                    bangla: "কনিকের সংজ্ঞায় ব্যবহৃত একটি স্থির বিন্দু"
                  }
                },
                {
                  termEnglish: "Directrix",
                  termBangla: "নিয়ামক রেখা",
                  symbol: "l",
                  definition: {
                    english: "A fixed line used in the definition of a conic",
                    bangla: "কনিকের সংজ্ঞায় ব্যবহৃত একটি স্থির রেখা"
                  }
                },
                {
                  termEnglish: "Eccentricity",
                  termBangla: "উৎকেন্দ্রিকতা",
                  symbol: "e",
                  definition: {
                    english: "Ratio of distance from focus to distance from directrix: e = PF/PM",
                    bangla: "উপকেন্দ্র থেকে দূরত্বের এবং নিয়ামক রেখা থেকে দূরত্বের অনুপাত: e = PF/PM"
                  }
                },
                {
                  termEnglish: "Vertex",
                  termBangla: "শীর্ষবিন্দু",
                  symbol: "V",
                  definition: {
                    english: "Point where the conic intersects its axis of symmetry",
                    bangla: "যে বিন্দুতে কনিক তার প্রতিসাম্য অক্ষকে ছেদ করে"
                  }
                },
                {
                  termEnglish: "Latus Rectum",
                  termBangla: "উপকেন্দ্রিক লম্ব",
                  symbol: "LL'",
                  definition: {
                    english: "Chord through focus perpendicular to axis",
                    bangla: "উপকেন্দ্র দিয়ে অক্ষের লম্বভাবে যাওয়া জ্যা"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Classification by Eccentricity",
                  latex: "e < 1: \\text{Ellipse}, \\quad e = 1: \\text{Parabola}, \\quad e > 1: \\text{Hyperbola}",
                  unicode: "e < 1: Ellipse, e = 1: Parabola, e > 1: Hyperbola",
                  description: {
                    english: "Conics are classified by their eccentricity value",
                    bangla: "কনিকগুলো তাদের উৎকেন্দ্রিকতা মান দ্বারা শ্রেণীবদ্ধ করা হয়"
                  }
                },
                {
                  name: "General Conic Equation",
                  latex: "Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0",
                  unicode: "Ax² + Bxy + Cy² + Dx + Ey + F = 0",
                  description: {
                    english: "General second-degree equation representing all conics",
                    bangla: "সকল কনিক প্রতিনিধিত্বকারী সাধারণ দ্বিতীয় মাত্রার সমীকরণ"
                  }
                },
                {
                  name: "Discriminant Test",
                  latex: "B^2 - 4AC < 0: \\text{Ellipse}, \\quad = 0: \\text{Parabola}, \\quad > 0: \\text{Hyperbola}",
                  unicode: "B² - 4AC < 0: Ellipse, = 0: Parabola, > 0: Hyperbola",
                  description: {
                    english: "Test to determine conic type from general equation",
                    bangla: "সাধারণ সমীকরণ থেকে কনিকের ধরন নির্ণয়ের পরীক্ষা"
                  }
                }
              ],
              
              keySummary: {
                english: [
                  "Conics formed by intersecting plane with cone",
                  "Four types: circle, ellipse, parabola, hyperbola",
                  "Classified by eccentricity: e < 1, e = 1, e > 1",
                  "Each has focus, directrix, and vertex",
                  "General equation: Ax² + Bxy + Cy² + Dx + Ey + F = 0"
                ],
                bangla: [
                  "সমতল দ্বারা শঙ্কু ছেদ করে কনিক গঠিত হয়",
                  "চার প্রকার: বৃত্ত, উপবৃত্ত, পরাবৃত্ত, অধিবৃত্ত",
                  "উৎকেন্দ্রিকতা দ্বারা শ্রেণীবদ্ধ: e < 1, e = 1, e > 1",
                  "প্রতিটির উপকেন্দ্র, নিয়ামক রেখা এবং শীর্ষবিন্দু আছে",
                  "সাধারণ সমীকরণ: Ax² + Bxy + Cy² + Dx + Ey + F = 0"
                ]
              }
            },
            
            connections: {
              prerequisites: ["hsc1_ch3_t1", "hsc1_ch4_t1"],
              nextTopics: ["hsc2_ch6_t2", "hsc2_ch6_t3", "hsc2_ch6_t4"],
              relatedTopics: ["hsc1_ch9_t1", "hsc1_ch10_t1"]
            }
          }
        ]
      },
      
      {
        id: "hsc2_ch10",
        number: 10,
        titleEnglish: "Probability",
        titleBangla: "সম্ভাবনা",
        difficulty: "intermediate",
        
        topics: [
          {
            id: "hsc2_ch10_t1",
            titleEnglish: "Advanced Probability",
            titleBangla: "উন্নত সম্ভাবনা",
            
            content: {
              descriptionEnglish: "Advanced probability includes conditional probability, independence, and probability distributions",
              descriptionBangla: "উন্নত সম্ভাবনায় শর্তাধীন সম্ভাবনা, স্বাধীনতা এবং সম্ভাবনা বিতরণ অন্তর্ভুক্ত",
              
              mathematicalTerms: [
                {
                  termEnglish: "Conditional Probability",
                  termBangla: "শর্তাধীন সম্ভাবনা",
                  symbol: "P(A|B)",
                  definition: {
                    english: "Probability of A given that B has occurred",
                    bangla: "B ঘটেছে জেনে A এর সম্ভাবনা"
                  }
                },
                {
                  termEnglish: "Independence",
                  termBangla: "স্বাধীনতা",
                  symbol: "P(A∩B) = P(A)P(B)",
                  definition: {
                    english: "Events A and B are independent if occurrence of one doesn't affect the other",
                    bangla: "ঘটনা A এবং B স্বাধীন যদি একটির ঘটন অন্যটিকে প্রভাবিত না করে"
                  }
                },
                {
                  termEnglish: "Bayes' Theorem",
                  termBangla: "বেইসের উপপাদ্য",
                  symbol: "P(A|B) = P(B|A)P(A)/P(B)",
                  definition: {
                    english: "Relates conditional probabilities of two events",
                    bangla: "দুটি ঘটনার শর্তাধীন সম্ভাবনাকে সম্পর্কিত করে"
                  }
                }
              ],
              
              formulas: [
                {
                  name: "Conditional Probability",
                  latex: "P(A|B) = \\frac{P(A \\cap B)}{P(B)}",
                  unicode: "P(A|B) = P(A∩B) / P(B)",
                  description: {
                    english: "Probability of A given B has occurred",
                    bangla: "B ঘটেছে জেনে A এর সম্ভাবনা"
                  }
                },
                {
                  name: "Multiplication Rule",
                  latex: "P(A \\cap B) = P(A) \\cdot P(B|A)",
                  unicode: "P(A∩B) = P(A) · P(B|A)",
                  description: {
                    english: "For dependent events",
                    bangla: "নির্ভরশীল ঘটনার জন্য"
                  }
                },
                {
                  name: "Total Probability",
                  latex: "P(A) = \\sum P(A|B_i)P(B_i)",
                  unicode: "P(A) = Σ P(A|Bᵢ)P(Bᵢ)",
                  description: {
                    english: "Law of total probability for partitioned sample space",
                    bangla: "বিভক্ত নমুনা ক্ষেত্রের জন্য মোট সম্ভাবনার সূত্র"
                  }
                }
              ],
              
              keySummary: {
                english: [
                  "Conditional probability: P(A|B) = P(A∩B)/P(B)",
                  "Independent events: P(A∩B) = P(A)P(B)",
                  "Bayes' Theorem connects P(A|B) and P(B|A)",
                  "Total probability theorem for partitions",
                  "Complementary probability: P(A') = 1 - P(A)"
                ],
                bangla: [
                  "শর্তাধীন সম্ভাবনা: P(A|B) = P(A∩B)/P(B)",
                  "স্বাধীন ঘটনা: P(A∩B) = P(A)P(B)",
                  "বেইসের উপপাদ্য P(A|B) এবং P(B|A) সংযুক্ত করে",
                  "বিভাজনের জন্য মোট সম্ভাবনা উপপাদ্য",
                  "পূরক সম্ভাবনা: P(A') = 1 - P(A)"
                ]
              },
              
              examImportance: {
                frequency: "high",
                marks: "8-12 marks typically",
                boards: ["All Bangladesh Education Boards"]
              }
            },
            
            connections: {
              prerequisites: ["ssc_ch14_t1", "hsc1_ch5_t1"],
              nextTopics: [],
              relatedTopics: ["hsc1_ch5_t2", "hsc2_ch5_t1"],
              applications: ["statistics", "data_science", "real_world_decision_making"]
            }
          }
        ]
      }
    ]
  },
  
  // LEARNING PATHS - Progressive connections across levels
  learningPaths: {
    algebra_path: {
      id: "path_algebra",
      nameEnglish: "Algebra Mastery Path",
      nameBangla: "বীজগণিত দক্ষতা পথ",
      description: {
        english: "Complete algebraic journey from basic sets to complex numbers",
        bangla: "মৌলিক সেট থেকে জটিল সংখ্যা পর্যন্ত সম্পূর্ণ বীজগণিত যাত্রা"
      },
      difficulty: "progressive",
      nodes: [
        "ssc_ch1_t1",    // Set Theory
        "ssc_ch2_t1",    // Polynomials
        "ssc_ch5_t1",    // Equations
        "hsc1_ch1_t1",   // Matrices
        "hsc2_ch3_t1",   // Complex Numbers
        "hsc2_ch4_t1"    // Polynomial Equations
      ]
    },
    
    geometry_path: {
      id: "path_geometry",
      nameEnglish: "Geometry Evolution Path",
      nameBangla: "জ্যামিতি বিবর্তন পথ",
      description: {
        english: "From Euclidean geometry to analytical conics",
        bangla: "ইউক্লিডীয় জ্যামিতি থেকে বিশ্লেষণাত্মক কনিক পর্যন্ত"
      },
      difficulty: "progressive",
      nodes: [
        "ssc_ch3_t1",    // Basic Geometry
        "ssc_ch11_t1",   // Coordinate Geometry
        "hsc1_ch3_t1",   // Straight Lines
        "hsc1_ch4_t1",   // Circles
        "hsc2_ch6_t1"    // Conic Sections
      ]
    },
    
    calculus_path: {
      id: "path_calculus",
      nameEnglish: "Calculus Foundation Path",
      nameBangla: "ক্যালকুলাস ভিত্তি পথ",
      description: {
        english: "Building calculus from functions to integration",
        bangla: "ফাংশন থেকে যোগজীকরণ পর্যন্ত ক্যালকুলাস নির্মাণ"
      },
      difficulty: "advanced",
      nodes: [
        "ssc_ch1_t2",    // Functions
        "hsc1_ch8_t1",   // Advanced Functions
        "hsc1_ch9_t1",   // Limits
        "hsc1_ch9_t2",   // Differentiation
        "hsc1_ch10_t1"   // Integration
      ]
    },
    
    trigonometry_path: {
      id: "path_trigonometry",
      nameEnglish: "Trigonometry Complete Path",
      nameBangla: "ত্রিকোণমিতি সম্পূর্ণ পথ",
      description: {
        english: "From basic ratios to inverse functions",
        bangla: "মৌলিক অনুপাত থেকে বিপরীত ফাংশন পর্যন্ত"
      },
      difficulty: "intermediate",
      nodes: [
        "ssc_ch8_t1",    // Basic Trigonometry
        "hsc1_ch6_t1",   // Trigonometric Ratios
        "hsc1_ch7_t1",   // Compound Angles
        "hsc2_ch7_t1"    // Inverse Trig Functions
      ]
    }
  },
  
  // CROSS-CONNECTIONS - Related topics across chapters
  crossConnections: [
    {
      from: "ssc_ch1_t1",
      to: "hsc1_ch1_t1",
      type: "foundation",
      strength: "strong",
      description: {
        english: "Set theory provides foundation for matrix operations",
        bangla: "সেট তত্ত্ব ম্যাট্রিক্স ক্রিয়ার ভিত্তি প্রদান করে"
      }
    },
    {
      from: "ssc_ch8_t1",
      to: "hsc2_ch3_t1",
      type: "prerequisite",
      strength: "essential",
      description: {
        english: "Trigonometry essential for complex number polar form",
        bangla: "জটিল সংখ্যার পোলার রূপের জন্য ত্রিকোণমিতি অপরিহার্য"
      }
    },
    {
      from: "hsc1_ch2_t1",
      to: "hsc2_ch8_t1",
      type: "application",
      strength: "strong",
      description: {
        english: "Vectors applied in statics and mechanics",
        bangla: "স্থিতিবিদ্যা এবং বলবিদ্যায় ভেক্টর প্রয়োগ করা হয়"
      }
    },
    {
      from: "hsc1_ch9_t1",
      to: "hsc1_ch10_t1",
      type: "sequential",
      strength: "essential",
      description: {
        english: "Differentiation is inverse of integration",
        bangla: "অন্তরীকরণ যোগজীকরণের বিপরীত"
      }
    },
    {
      from: "hsc1_ch5_t1",
      to: "hsc2_ch10_t1",
      type: "related",
      strength: "medium",
      description: {
        english: "Combinatorics used in probability calculations",
        bangla: "সম্ভাবনা গণনায় সমবায়বিদ্যা ব্যবহৃত হয়"
      }
    }
  ]
};