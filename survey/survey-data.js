/* Colophon Edge Kit - survey data (single source for survey A and B, EN / zh-Hans / ES).
 * Texts are transcribed from research/anketa/anketa-*.md by tools/import_anketa.py (wording unchanged).
 * Structure (ids, types, limits) is in `surveys`; per-language wording in `text[lang]`, same order of options.
 * Classic script (window.CEK_SURVEY_DATA) or CommonJS module (Node tests). No network, no dependencies. */

(function (g) {
  'use strict';
  var D = {
   "formatVersion": 1,
   "langs": [
    "en",
    "zh-Hans",
    "es"
   ],
   "surveys": {
    "A": {
     "id": "A",
     "questions": [
      {
       "id": "q1",
       "type": "single",
       "options": [
        {
         "id": "eufymake_e1"
        },
        {
         "id": "morpho"
        },
        {
         "id": "procolored"
        },
        {
         "id": "xtool_o1"
        },
        {
         "id": "desktop_other"
        },
        {
         "id": "industrial"
        },
        {
         "id": "plan_to_buy"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true
      },
      {
       "id": "q2",
       "type": "single",
       "options": [
        {
         "id": "lt30"
        },
        {
         "id": "r30_49"
        },
        {
         "id": "r50_79"
        },
        {
         "id": "r80_119"
        },
        {
         "id": "ge120"
        },
        {
         "id": "dont_know"
        }
       ],
       "required": true,
       "hint": true
      },
      {
       "id": "q3",
       "type": "multi",
       "options": [
        {
         "id": "gifts"
        },
        {
         "id": "signs"
        },
        {
         "id": "books"
        },
        {
         "id": "packaging"
        },
        {
         "id": "prototypes"
        },
        {
         "id": "personalised"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true
      },
      {
       "id": "q4",
       "type": "single",
       "options": [
        {
         "id": "never_thought"
        },
        {
         "id": "thought"
        },
        {
         "id": "tried"
        },
        {
         "id": "sometimes"
        },
        {
         "id": "regular"
        }
       ],
       "required": true
      },
      {
       "id": "q5",
       "type": "multi",
       "options": [
        {
         "id": "hold_flat"
        },
        {
         "id": "height_limit"
        },
        {
         "id": "ink_bleed"
        },
        {
         "id": "ink_stick"
        },
        {
         "id": "pages_fan"
        },
        {
         "id": "align"
        },
        {
         "id": "artwork"
        },
        {
         "id": "time"
        },
        {
         "id": "no_idea"
        },
        {
         "id": "none"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true,
       "exclusive": "none"
      },
      {
       "id": "q6",
       "type": "single",
       "options": [
        {
         "id": "no"
        },
        {
         "id": "unlikely"
        },
        {
         "id": "maybe"
        },
        {
         "id": "likely"
        },
        {
         "id": "right_away"
        }
       ],
       "required": true
      },
      {
       "id": "q7",
       "type": "single",
       "options": [
        {
         "id": "own"
        },
        {
         "id": "order_part"
        },
        {
         "id": "no"
        }
       ],
       "required": true
      },
      {
       "id": "q8",
       "type": "number",
       "required": true
      },
      {
       "id": "q9",
       "type": "single",
       "options": [
        {
         "id": "not_at_all"
        },
        {
         "id": "slightly"
        },
        {
         "id": "moderately"
        },
        {
         "id": "very"
        },
        {
         "id": "start_looking"
        }
       ],
       "required": true
      },
      {
       "id": "q10",
       "type": "multi",
       "options": [
        {
         "id": "edge_colour"
        },
        {
         "id": "covers"
        },
        {
         "id": "foil"
        },
        {
         "id": "varnish"
        },
        {
         "id": "cut_crease"
        },
        {
         "id": "personalise"
        },
        {
         "id": "one_machine"
        },
        {
         "id": "none"
        }
       ],
       "required": true,
       "max": 2,
       "randomize": true,
       "anchor": [
        "none"
       ],
       "exclusive": "none"
      },
      {
       "id": "q11",
       "type": "vw",
       "required": true,
       "fields": [
        "cheap",
        "bargain",
        "expensive",
        "toocostly"
       ],
       "never": true
      },
      {
       "id": "q12",
       "type": "optional",
       "required": false,
       "regionOptions": [
        "north_america",
        "latam",
        "europe",
        "mea",
        "china",
        "other_asia",
        "no_say"
       ]
      }
     ]
    },
    "B": {
     "id": "B",
     "questions": [
      {
       "id": "q1",
       "type": "single",
       "options": [
        {
         "id": "author_self"
        },
        {
         "id": "author_crowd"
        },
        {
         "id": "small_press"
        },
        {
         "id": "publisher"
        },
        {
         "id": "bookbinder"
        },
        {
         "id": "custom_seller"
        },
        {
         "id": "subscription"
        },
        {
         "id": "print_shop"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true
      },
      {
       "id": "q2",
       "type": "single",
       "options": [
        {
         "id": "none"
        },
        {
         "id": "r1_50"
        },
        {
         "id": "r51_200"
        },
        {
         "id": "r201_500"
        },
        {
         "id": "r501_2000"
        },
        {
         "id": "gt2000"
        }
       ],
       "required": true
      },
      {
       "id": "q3",
       "type": "multi",
       "options": [
        {
         "id": "edges"
        },
        {
         "id": "foil"
        },
        {
         "id": "emboss"
        },
        {
         "id": "varnish"
        },
        {
         "id": "slipcase"
        },
        {
         "id": "personalisation"
        },
        {
         "id": "none"
        }
       ],
       "required": true,
       "exclusive": "none"
      },
      {
       "id": "q4",
       "type": "single",
       "options": [
        {
         "id": "by_hand"
        },
        {
         "id": "my_printer"
        },
        {
         "id": "specialist"
        },
        {
         "id": "local_maker"
        },
        {
         "id": "mix"
        },
        {
         "id": "none_made"
        }
       ],
       "required": true
      },
      {
       "id": "q5",
       "type": "number",
       "required": true
      },
      {
       "id": "q6",
       "type": "multi",
       "options": [
        {
         "id": "moq"
        },
        {
         "id": "cost"
        },
        {
         "id": "waiting"
        },
        {
         "id": "quality"
        },
        {
         "id": "design_choice"
        },
        {
         "id": "shipping"
        },
        {
         "id": "supplier"
        },
        {
         "id": "setup"
        },
        {
         "id": "no_problem"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true,
       "max": 2,
       "randomize": true,
       "anchor": [
        "no_problem",
        "other"
       ],
       "exclusive": "no_problem"
      },
      {
       "id": "q7",
       "type": "single",
       "options": [
        {
         "id": "never"
        },
        {
         "id": "accepted"
        },
        {
         "id": "larger_run"
        },
        {
         "id": "dropped"
        },
        {
         "id": "na"
        }
       ],
       "required": true
      },
      {
       "id": "q8",
       "type": "single",
       "options": [
        {
         "id": "lt1w"
        },
        {
         "id": "w1_2"
        },
        {
         "id": "w2_4"
        },
        {
         "id": "w4_8"
        },
        {
         "id": "gt8w"
        },
        {
         "id": "dont_know"
        }
       ],
       "required": true
      },
      {
       "id": "q9",
       "type": "single",
       "options": [
        {
         "id": "buy_own"
        },
        {
         "id": "local_service"
        },
        {
         "id": "share"
        },
        {
         "id": "keep_supplier"
        },
        {
         "id": "no_special"
        },
        {
         "id": "not_sure"
        }
       ],
       "required": true
      },
      {
       "id": "q10",
       "type": "vw",
       "required": true,
       "fields": [
        "cheap",
        "bargain",
        "expensive",
        "toocostly"
       ],
       "never": true
      },
      {
       "id": "q11",
       "type": "multi",
       "options": [
        {
         "id": "samples"
        },
        {
         "id": "video"
        },
        {
         "id": "reviews"
        },
        {
         "id": "warranty"
        },
        {
         "id": "local_support"
        },
        {
         "id": "trial"
        },
        {
         "id": "specs"
        },
        {
         "id": "instalments"
        },
        {
         "id": "other",
         "other": true
        }
       ],
       "required": true,
       "max": 3,
       "randomize": true,
       "anchor": [
        "other"
       ]
      },
      {
       "id": "q12",
       "type": "optional",
       "required": false,
       "regionOptions": [
        "north_america",
        "latam",
        "europe",
        "mea",
        "china",
        "other_asia",
        "no_say"
       ]
      }
     ]
    }
   },
   "text": {
    "en": {
     "surveys": {
      "A": {
       "title": "for UV-printer owners and makers",
       "intro": "We are a small independent team exploring whether tools for finishing books (colour on book edges, covers, foil, boxes) would be useful to people who already own a desktop UV printer. This anonymous survey takes about 4 minutes; we are not selling anything.",
       "privacy": "No personal data is needed. Your email is optional and is used only to send you the results.",
       "q": {
        "q1": {
         "text": "Which printer do you mainly use?",
         "options": [
          "eufyMake E1",
          "Morpho",
          "Procolored (V11, V11 Pro or other model)",
          "xTool O1 Omni",
          "Another desktop UV flatbed (A4/A3 size)",
          "An industrial or large-format UV flatbed (for example Roland, Mimaki, Mutoh)",
          "I do not own one yet, but I plan to buy one",
          "Other"
         ]
        },
        "q2": {
         "text": "What is the tallest object you actually print on with it in everyday work?",
         "options": [
          "Under 30 mm",
          "30 to 49 mm",
          "50 to 79 mm",
          "80 to 119 mm",
          "120 mm or more",
          "I do not know"
         ],
         "hint": "Not the figure on the spec sheet"
        },
        "q3": {
         "text": "What do you mainly print?",
         "options": [
          "Phone cases, cards, keychains, small gifts",
          "Signs, plaques, wood, acrylic, metal or glass items",
          "Notebooks, books or book covers",
          "Packaging, boxes, labels",
          "Prototypes, models, tools",
          "Personalised items for customers",
          "Other"
         ]
        },
        "q4": {
         "text": "Have you ever printed on the edges of a book block (the fore-edge, top or bottom of the pages)?",
         "options": [
          "I have never thought about it",
          "I have thought about it but not tried",
          "I tried once or twice",
          "I do it from time to time for myself",
          "I do it regularly, including for customers"
         ]
        },
        "q5": {
         "text": "What problems have you had, or do you expect, when printing on book edges?",
         "options": [
          "Holding the pages flat and tight",
          "Object height limit of my printer",
          "Ink soaking into or bleeding on the paper",
          "Ink not sticking evenly, or colour looks dull",
          "Pages fanning out or sticking together",
          "Aligning the print to the edge",
          "Preparing the artwork (distortion, size, bleed)",
          "It takes too much time per copy",
          "I have no clear idea",
          "None",
          "Other"
         ]
        },
        "q6": {
         "text": "Imagine a free file for a clamp that you print on any 3D printer, plus a free web tool that prepares your artwork for book edges. How likely would you be to try them?",
         "options": [
          "Would not try",
          "Unlikely",
          "Maybe",
          "Likely",
          "Would try right away"
         ]
        },
        "q7": {
         "text": "Do you have access to a 3D printer?",
         "options": [
          "Yes, my own",
          "No, but I could order a printed part",
          "No"
         ]
        },
        "q8": {
         "text": "Suppose the same clamp were available ready-made, printed and shipped to you. What is the most you would pay for it, shipping included? Enter an amount in US dollars, or 0 if you would not buy it."
        },
        "q9": {
         "text": "Now imagine a single desktop machine, roughly the size of an A3 printer, that finishes books. It does not exist yet. It would print colour on book edges, print UV colour on covers, apply foil without making dies, add raised (spot) varnish, cut and crease board for slipcases and boxes, and personalise each copy. How interested would you be in a machine like this?",
         "options": [
          "Not at all interested",
          "Slightly interested",
          "Moderately interested",
          "Very interested",
          "I would start looking to buy one"
         ]
        },
        "q10": {
         "text": "Which of these would matter most to you? Choose up to two.",
         "options": [
          "Colour on book edges",
          "Printing on covers",
          "Foil without dies",
          "Raised varnish",
          "Cutting and creasing slipcases and boxes",
          "Personalising each copy",
          "One machine and one piece of software instead of several devices",
          "None of these"
         ]
        },
        "q11": {
         "text": "Price check for that machine. Please answer in US dollars. There are no right answers.",
         "fields": [
          "At what price would the machine be so cheap that you would doubt its quality?",
          "At what price would you consider it a bargain, good value for the money?",
          "At what price would it start to feel expensive, but you would still consider buying it?",
          "At what price would it be too expensive for you to consider?"
         ],
         "never": "I would never consider buying such a machine, whatever the price"
        },
        "q12": {
         "region": {
          "text": "Which part of the world are you in?",
          "options": [
           "North America",
           "Latin America",
           "Europe",
           "Middle East and Africa",
           "Mainland China",
           "Other Asia and Oceania",
           "Prefer not to say"
          ]
         },
         "email": {
          "text": "Email, if you want the results"
         }
        }
       }
      },
      "B": {
       "title": "for authors, small presses and bookbinders",
       "intro": "We are a small independent team exploring whether a tool for finishing special-edition books (colour on edges, foil, covers, slipcases) would help people who make small print runs. This anonymous survey takes about 4 minutes; we are not selling anything.",
       "privacy": "No personal data is needed. Your email is optional and is used only to send you the results.",
       "q": {
        "q1": {
         "text": "Which best describes you?",
         "options": [
          "Independent author who self-publishes",
          "Author running or planning a crowdfunding campaign for a book",
          "Small press (fewer than 10 titles a year)",
          "Publisher (10 or more titles a year)",
          "Bookbinder or maker who sells hand-finished books or boxes",
          "Seller of custom or personalised books online (for example Etsy)",
          "Subscription-box or special-edition company",
          "Print or finishing shop",
          "Other"
         ]
        },
        "q2": {
         "text": "In a typical year, how many special or limited-edition copies do you make or order? (Special means sprayed or printed edges, foil, a custom cover or a case.)",
         "options": [
          "None",
          "1 to 50",
          "51 to 200",
          "201 to 500",
          "501 to 2,000",
          "More than 2,000"
         ]
        },
        "q3": {
         "text": "Which of these did you have on a book in the last two years?",
         "options": [
          "Coloured, sprayed or printed edges",
          "Foil stamping",
          "Embossing or debossing",
          "Raised or spot varnish",
          "Slipcase, box or case",
          "Personalisation (names, numbers, signatures)",
          "None of these"
         ]
        },
        "q4": {
         "text": "Who does that finishing today?",
         "options": [
          "I do it myself by hand",
          "The printer that makes my books, as part of the job",
          "A specialist finishing company",
          "A local maker or bindery",
          "A mix of the above",
          "I have not made any special editions"
         ]
        },
        "q5": {
         "text": "About how much extra does the finishing cost you per copy, including materials and your time if you do it yourself? Enter an amount in US dollars, or 0 if none."
        },
        "q6": {
         "text": "What is the biggest problem with special-edition finishing today? Choose up to two.",
         "options": [
          "Minimum order quantities",
          "Cost per copy",
          "Waiting time",
          "Inconsistent quality",
          "Limited design choices",
          "Damage or errors in shipping",
          "Finding a reliable supplier",
          "Setup or artwork preparation",
          "No real problem",
          "Other"
         ]
        },
        "q7": {
         "text": "Has a minimum order ever affected a project?",
         "options": [
          "I have never run into one",
          "Yes, but I accepted it",
          "Yes, I made a larger run than I wanted",
          "Yes, I dropped or simplified the idea",
          "Not applicable"
         ]
        },
        "q8": {
         "text": "From sending the files to receiving finished copies, how long does finishing usually take you?",
         "options": [
          "Less than a week",
          "1 to 2 weeks",
          "2 to 4 weeks",
          "4 to 8 weeks",
          "More than 8 weeks",
          "I do not know"
         ]
        },
        "q9": {
         "text": "Imagine a single desktop machine, roughly the size of an A3 printer, that finishes books. It does not exist yet. It would print colour on book edges, print UV colour on covers, apply foil without making dies, add raised (spot) varnish, cut and crease board for slipcases and boxes, and personalise each copy. For your next special edition, which would you most likely choose?",
         "options": [
          "Buy my own machine",
          "Use a local maker or service that owns one",
          "Share a machine with other people or a studio",
          "Keep using my current supplier",
          "Not make special editions",
          "Not sure"
         ]
        },
        "q10": {
         "text": "Price check for that machine. Please answer in US dollars. There are no right answers.",
         "fields": [
          "At what price would the machine be so cheap that you would doubt its quality?",
          "At what price would you consider it a bargain, good value for the money?",
          "At what price would it start to feel expensive, but you would still consider buying it?",
          "At what price would it be too expensive for you to consider?"
         ],
         "never": "I would never consider buying such a machine, whatever the price"
        },
        "q11": {
         "text": "What would you need to see before you trusted a new hardware brand? Choose up to three.",
         "options": [
          "Physical samples I can touch",
          "Video of the full process on real books",
          "Reviews from people like me",
          "Warranty and a refund policy",
          "Local service and support",
          "A chance to try it before buying",
          "Published specifications and test results",
          "Payment in instalments",
          "Other"
         ]
        },
        "q12": {
         "region": {
          "text": "Which part of the world are you in?",
          "options": [
           "North America",
           "Latin America",
           "Europe",
           "Middle East and Africa",
           "Mainland China",
           "Other Asia and Oceania",
           "Prefer not to say"
          ]
         },
         "email": {
          "text": "Email, if you want the results"
         }
        }
       }
      }
     }
    },
    "zh-Hans": {
     "surveys": {
      "A": {
       "title": "面向 UV 打印机用户与创客",
       "intro": "我们是一支小型独立团队，正在了解：已经拥有桌面 UV 打印机的人，是否需要一些给书籍做后期加工的工具（书口彩印、封面、烫金、书函）。本问卷匿名，约 4 分钟，我们不卖任何东西。",
       "privacy": "无需填写任何个人信息。邮箱为选填，仅用于把调研结果发给你。",
       "q": {
        "q1": {
         "text": "你主要使用哪台打印机？",
         "options": [
          "eufyMake E1",
          "Morpho",
          "Procolored（V11、V11 Pro 或其他型号）",
          "xTool O1 Omni",
          "其他桌面 UV 平板打印机（A4/A3 级别）",
          "工业级或大幅面 UV 平板机（例如 Roland、Mimaki、Mutoh）",
          "还没有，但打算买",
          "其他"
         ]
        },
        "q2": {
         "text": "日常工作中，你实际能打印的物体最高是多少？",
         "options": [
          "低于 30 mm",
          "30 至 49 mm",
          "50 至 79 mm",
          "80 至 119 mm",
          "120 mm 及以上",
          "不清楚"
         ],
         "hint": "指实际使用，不是参数表上的数字"
        },
        "q3": {
         "text": "你主要打印什么？",
         "options": [
          "手机壳、卡片、钥匙扣、小礼品",
          "标牌、木制品、亚克力、金属或玻璃制品",
          "笔记本、书籍或书籍封面",
          "包装、盒子、标签",
          "样件、模型、工具",
          "为客户做的个性化定制",
          "其他"
         ]
        },
        "q4": {
         "text": "你是否在书块的书口（前口、书顶、书脚）上打印过？",
         "options": [
          "从没想过",
          "想过，但没试过",
          "试过一两次",
          "偶尔自己做",
          "经常做，包括接单给客户做"
         ]
        },
        "q5": {
         "text": "在书口上打印时，你遇到过或预计会遇到哪些问题？",
         "options": [
          "把书页压平、夹紧很难",
          "打印机的物体高度限制",
          "墨水渗入纸张或晕开",
          "墨水附着不均，或颜色发闷",
          "书页散开或粘连",
          "图案与书口对位",
          "图稿处理（变形、尺寸、出血）",
          "每本耗时太长",
          "说不清楚",
          "没有问题",
          "其他"
         ]
        },
        "q6": {
         "text": "假设有一个可以用任何 3D 打印机自行打印的免费夹具文件，再加一个免费的网页工具帮你处理书口图稿。你尝试的可能性有多大？",
         "options": [
          "不会尝试",
          "不太可能",
          "也许会",
          "很可能",
          "会马上试"
         ]
        },
        "q7": {
         "text": "你能使用 3D 打印机吗？",
         "options": [
          "能，自己有",
          "没有，但可以订购打印件",
          "没有"
         ]
        },
        "q8": {
         "text": "假设同样的夹具已经打印好并寄到你手上。包含运费，你最多愿意付多少钱？请填写美元金额；如果不会购买，请填 0。"
        },
        "q9": {
         "text": "再设想一台桌面一体机，大小约相当于一台 A3 打印机，用来做书籍后期加工。它目前还不存在。它可以在书口上打印彩色图案，在封面上做 UV 彩印，无需制版即可烫金，做局部凸起上光，裁切和压痕灰板来制作书函与盒子，并为每一本做个性化定制。你对这样的机器有多大兴趣？",
         "options": [
          "完全没兴趣",
          "有一点兴趣",
          "有一定兴趣",
          "很有兴趣",
          "我会开始找来买"
         ]
        },
        "q10": {
         "text": "以下哪些对你最重要？最多选两项。",
         "options": [
          "书口彩印",
          "封面打印",
          "免制版烫金",
          "局部凸起上光",
          "裁切与压痕，制作书函和盒子",
          "每本个性化定制",
          "一台机器、一套软件，代替多台设备",
          "以上都不重要"
         ]
        },
        "q11": {
         "text": "这台机器的价格判断。请用美元作答，没有标准答案。",
         "fields": [
          "价格低到什么程度，你会怀疑它的质量？",
          "价格多少，你觉得很划算、物有所值？",
          "价格多少，你开始觉得偏贵，但仍会考虑购买？",
          "价格多少，你觉得太贵，根本不会考虑？"
         ],
         "never": "无论多少钱，我都不会考虑买这样的机器"
        },
        "q12": {
         "region": {
          "text": "你所在的地区？",
          "options": [
           "北美",
           "拉丁美洲",
           "欧洲",
           "中东与非洲",
           "中国大陆",
           "亚洲其他地区与大洋洲",
           "不愿透露"
          ]
         },
         "email": {
          "text": "如果想收到结果，请留邮箱"
         }
        }
       }
      },
      "B": {
       "title": "面向作者、小型出版社与装订师",
       "intro": "我们是一支小型独立团队，正在了解：对做小批量印刷的人来说，特装版书籍的后期加工工具（书口彩印、烫金、封面、书函）是否有用。本问卷匿名，约 4 分钟，我们不卖任何东西。",
       "privacy": "无需填写任何个人信息。邮箱为选填，仅用于把调研结果发给你。",
       "q": {
        "q1": {
         "text": "下列哪项最符合你的情况？",
         "options": [
          "自己出版的独立作者",
          "正在或计划为一本书做众筹的作者",
          "小型出版社（每年少于 10 个品种）",
          "出版方（每年 10 个品种及以上）",
          "销售手工装帧书或盒子的装订师或手作人",
          "在网上销售定制或个性化书籍的卖家（例如 Etsy）",
          "订阅盒或特装版公司",
          "印刷厂或后道加工厂",
          "其他"
         ]
        },
        "q2": {
         "text": "一般一年里，你制作或订购多少本特装版或限量版？（特装指书口刷边或彩印、烫金、定制封面或书函。）",
         "options": [
          "没有",
          "1 至 50 本",
          "51 至 200 本",
          "201 至 500 本",
          "501 至 2,000 本",
          "超过 2,000 本"
         ]
        },
        "q3": {
         "text": "最近两年，你的书用过下列哪些工艺？",
         "options": [
          "书口上色、刷边或彩印",
          "烫金（烫印）",
          "压凹或压凸",
          "局部凸起上光",
          "书函、盒子或函套",
          "个性化（姓名、编号、签名）",
          "以上都没有"
         ]
        },
        "q4": {
         "text": "目前这些后期加工由谁来做？",
         "options": [
          "我自己手工做",
          "印制我这本书的印刷厂，作为订单的一部分",
          "专业的后道加工公司",
          "本地的手作人或装订坊",
          "以上混合",
          "我没做过特装版"
         ]
        },
        "q5": {
         "text": "这些后期加工每本大约额外花多少钱？包含材料，若自己做请把自己的时间也算进去。请填写美元金额；没有请填 0。"
        },
        "q6": {
         "text": "目前特装版后期加工最大的问题是什么？最多选两项。",
         "options": [
          "最低起订量",
          "单本成本",
          "等待时间",
          "质量不稳定",
          "设计选择有限",
          "运输中损坏或出错",
          "找不到可靠的供应商",
          "设置或图稿准备",
          "没有明显问题",
          "其他"
         ]
        },
        "q7": {
         "text": "最低起订量是否影响过你的某个项目？",
         "options": [
          "从没遇到过",
          "遇到过，但我接受了",
          "遇到过，我做了比想要的更大的印量",
          "遇到过，我放弃了或简化了想法",
          "不适用"
         ]
        },
        "q8": {
         "text": "从发出文件到拿到成品，后期加工通常需要多长时间？",
         "options": [
          "不到一周",
          "1 至 2 周",
          "2 至 4 周",
          "4 至 8 周",
          "超过 8 周",
          "不清楚"
         ]
        },
        "q9": {
         "text": "设想一台桌面一体机，大小约相当于一台 A3 打印机，用来做书籍后期加工。它目前还不存在。它可以在书口上打印彩色图案，在封面上做 UV 彩印，无需制版即可烫金，做局部凸起上光，裁切和压痕灰板来制作书函与盒子，并为每一本做个性化定制。下一本特装版，你最可能怎么做？",
         "options": [
          "自己买一台",
          "找拥有这种机器的本地手作人或服务商",
          "与他人或工作室合用一台",
          "继续用现在的供应商",
          "不做特装版",
          "不确定"
         ]
        },
        "q10": {
         "text": "这台机器的价格判断。请用美元作答，没有标准答案。",
         "fields": [
          "价格低到什么程度，你会怀疑它的质量？",
          "价格多少，你觉得很划算、物有所值？",
          "价格多少，你开始觉得偏贵，但仍会考虑购买？",
          "价格多少，你觉得太贵，根本不会考虑？"
         ],
         "never": "无论多少钱，我都不会考虑买这样的机器"
        },
        "q11": {
         "text": "在信任一个新的硬件品牌之前，你需要看到什么？最多选三项。",
         "options": [
          "能摸到的实物样品",
          "在真实书籍上完整流程的视频",
          "和我情况相似的人的评价",
          "质保和退款政策",
          "本地售后与支持",
          "购买前能先试用",
          "公开的规格和测试结果",
          "分期付款",
          "其他"
         ]
        },
        "q12": {
         "region": {
          "text": "你所在的地区？",
          "options": [
           "北美",
           "拉丁美洲",
           "欧洲",
           "中东与非洲",
           "中国大陆",
           "亚洲其他地区与大洋洲",
           "不愿透露"
          ]
         },
         "email": {
          "text": "如果想收到结果，请留邮箱"
         }
        }
       }
      }
     }
    },
    "es": {
     "surveys": {
      "A": {
       "title": "para propietarios de impresoras UV y makers",
       "intro": "Somos un pequeño equipo independiente que está explorando si a quienes ya tienen una impresora UV de escritorio les serían útiles herramientas para el acabado de libros (color en los cantos, cubiertas, foil, estuches). Esta encuesta es anónima y dura unos 4 minutos; no vendemos nada.",
       "privacy": "No se necesitan datos personales. El correo electrónico es opcional y se usa únicamente para enviarte los resultados.",
       "q": {
        "q1": {
         "text": "¿Qué impresora usas principalmente?",
         "options": [
          "eufyMake E1",
          "Morpho",
          "Procolored (V11, V11 Pro u otro modelo)",
          "xTool O1 Omni",
          "Otra impresora UV plana de escritorio (tamaño A4/A3)",
          "Una impresora UV plana industrial o de gran formato (por ejemplo Roland, Mimaki, Mutoh)",
          "Todavía no tengo, pero pienso comprar una",
          "Otra"
         ]
        },
        "q2": {
         "text": "¿Cuál es la altura máxima de los objetos que imprimes realmente en tu trabajo diario?",
         "options": [
          "Menos de 30 mm",
          "De 30 a 49 mm",
          "De 50 a 79 mm",
          "De 80 a 119 mm",
          "120 mm o más",
          "No lo sé"
         ],
         "hint": "No la cifra de la ficha técnica"
        },
        "q3": {
         "text": "¿Qué imprimes principalmente?",
         "options": [
          "Fundas de móvil, tarjetas, llaveros, regalos pequeños",
          "Letreros, placas, objetos de madera, acrílico, metal o vidrio",
          "Cuadernos, libros o cubiertas de libros",
          "Embalajes, cajas, etiquetas",
          "Prototipos, maquetas, herramientas",
          "Artículos personalizados para clientes",
          "Otro"
         ]
        },
        "q4": {
         "text": "¿Has impreso alguna vez en los cantos de un bloque de libro (canto delantero, superior o inferior de las páginas)?",
         "options": [
          "Nunca lo había pensado",
          "Lo he pensado, pero no lo he probado",
          "Lo probé una o dos veces",
          "Lo hago de vez en cuando para mí",
          "Lo hago con regularidad, también para clientes"
         ]
        },
        "q5": {
         "text": "¿Qué problemas has tenido o esperas tener al imprimir en los cantos de un libro?",
         "options": [
          "Mantener las páginas planas y bien sujetas",
          "El límite de altura de mi impresora",
          "La tinta se absorbe o se corre en el papel",
          "La tinta no agarra de forma pareja o el color queda apagado",
          "Las páginas se abren en abanico o se pegan",
          "Alinear la impresión con el canto",
          "Preparar el diseño (deformación, tamaño, sangrado)",
          "Lleva demasiado tiempo por ejemplar",
          "No tengo una idea clara",
          "Ninguno",
          "Otro"
         ]
        },
        "q6": {
         "text": "Imagina un archivo gratuito de una pinza o prensa que se imprime en cualquier impresora 3D, más una herramienta web gratuita que prepara tu diseño para los cantos del libro. ¿Qué tan probable es que las pruebes?",
         "options": [
          "No las probaría",
          "Poco probable",
          "Quizás",
          "Probable",
          "Las probaría de inmediato"
         ]
        },
        "q7": {
         "text": "¿Tienes acceso a una impresora 3D?",
         "options": [
          "Sí, propia",
          "No, pero podría encargar una pieza impresa",
          "No"
         ]
        },
        "q8": {
         "text": "Supón que esa misma pinza se ofreciera ya impresa y enviada a tu casa. ¿Cuál es el máximo que pagarías por ella, con el envío incluido? Escribe una cantidad en dólares estadounidenses, o 0 si no la comprarías."
        },
        "q9": {
         "text": "Ahora imagina una sola máquina de escritorio, más o menos del tamaño de una impresora A3, para el acabado de libros. Todavía no existe. Imprimiría color en los cantos, imprimiría color UV en las cubiertas, aplicaría foil sin necesidad de matrices, añadiría barniz selectivo en relieve, cortaría y hendería cartón para estuches y cajas, y personalizaría cada ejemplar. ¿Qué tanto interés tendrías en una máquina así?",
         "options": [
          "Ningún interés",
          "Poco interés",
          "Interés moderado",
          "Mucho interés",
          "Empezaría a buscar una para comprarla"
         ]
        },
        "q10": {
         "text": "¿Cuáles de estas funciones serían las más importantes para ti? Elige hasta dos.",
         "options": [
          "Color en los cantos",
          "Impresión en cubiertas",
          "Foil sin matrices",
          "Barniz en relieve",
          "Corte y hendido para estuches y cajas",
          "Personalizar cada ejemplar",
          "Una sola máquina y un solo programa en lugar de varios equipos",
          "Ninguna de estas"
         ]
        },
        "q11": {
         "text": "Comprobación de precio para esa máquina. Responde en dólares estadounidenses. No hay respuestas correctas.",
         "fields": [
          "¿A qué precio sería tan barata que dudarías de su calidad?",
          "¿A qué precio te parecería una ganga, muy buena relación calidad-precio?",
          "¿A qué precio empezaría a parecerte cara, pero aún la considerarías?",
          "¿A qué precio sería demasiado cara como para considerarla?"
         ],
         "never": "No consideraría comprar una máquina así, sea cual sea el precio"
        },
        "q12": {
         "region": {
          "text": "¿En qué parte del mundo estás?",
          "options": [
           "Norteamérica",
           "América Latina",
           "Europa",
           "Oriente Medio y África",
           "China continental",
           "Resto de Asia y Oceanía",
           "Prefiero no decirlo"
          ]
         },
         "email": {
          "text": "Correo electrónico, si quieres recibir los resultados"
         }
        }
       }
      },
      "B": {
       "title": "para autores, editoriales pequeñas y encuadernadores",
       "intro": "Somos un pequeño equipo independiente que está explorando si una herramienta para el acabado de ediciones especiales (color en los cantos, foil, cubiertas, estuches) ayudaría a quienes hacen tiradas pequeñas. Esta encuesta es anónima y dura unos 4 minutos; no vendemos nada.",
       "privacy": "No se necesitan datos personales. El correo electrónico es opcional y se usa únicamente para enviarte los resultados.",
       "q": {
        "q1": {
         "text": "¿Cuál describe mejor tu caso?",
         "options": [
          "Autor o autora independiente que se autopublica",
          "Autor o autora que lleva o prepara una campaña de crowdfunding para un libro",
          "Editorial pequeña (menos de 10 títulos al año)",
          "Editorial (10 títulos o más al año)",
          "Encuadernador o artesano que vende libros o cajas acabados a mano",
          "Vendedor de libros personalizados o a medida en línea (por ejemplo, en Etsy)",
          "Empresa de cajas de suscripción o de ediciones especiales",
          "Imprenta o taller de acabados",
          "Otro"
         ]
        },
        "q2": {
         "text": "En un año típico, ¿cuántos ejemplares de edición especial o limitada haces o encargas? (Especial significa cantos pintados o impresos, foil, una cubierta a medida o un estuche.)",
         "options": [
          "Ninguno",
          "De 1 a 50",
          "De 51 a 200",
          "De 201 a 500",
          "De 501 a 2.000",
          "Más de 2.000"
         ]
        },
        "q3": {
         "text": "¿Cuáles de estos acabados has usado en algún libro en los últimos dos años?",
         "options": [
          "Cantos de color, pintados o impresos",
          "Estampado en caliente (foil)",
          "Relieve o bajorrelieve",
          "Barniz selectivo en relieve",
          "Estuche, caja o cofre",
          "Personalización (nombres, numeración, firmas)",
          "Ninguno de estos"
         ]
        },
        "q4": {
         "text": "¿Quién hace hoy esos acabados?",
         "options": [
          "Los hago yo mismo a mano",
          "La imprenta que hace mis libros, como parte del trabajo",
          "Una empresa especializada en acabados",
          "Un artesano o taller de encuadernación local",
          "Una combinación de los anteriores",
          "No he hecho ediciones especiales"
         ]
        },
        "q5": {
         "text": "¿Cuánto cuesta aproximadamente el acabado extra por ejemplar, incluidos los materiales y tu tiempo si lo haces tú? Escribe una cantidad en dólares estadounidenses, o 0 si no hay."
        },
        "q6": {
         "text": "¿Cuál es el mayor problema del acabado de ediciones especiales hoy? Elige hasta dos.",
         "options": [
          "Los pedidos mínimos",
          "El costo por ejemplar",
          "El tiempo de espera",
          "La calidad irregular",
          "Pocas opciones de diseño",
          "Daños o errores en el envío",
          "Encontrar un proveedor fiable",
          "La configuración o la preparación de los archivos",
          "Ningún problema real",
          "Otro"
         ]
        },
        "q7": {
         "text": "¿Un pedido mínimo ha afectado alguna vez a un proyecto tuyo?",
         "options": [
          "Nunca me he encontrado con uno",
          "Sí, pero lo acepté",
          "Sí, hice una tirada mayor de la que quería",
          "Sí, abandoné o simplifiqué la idea",
          "No aplica"
         ]
        },
        "q8": {
         "text": "Desde que envías los archivos hasta que recibes los ejemplares terminados, ¿cuánto suele tardar el acabado?",
         "options": [
          "Menos de una semana",
          "De 1 a 2 semanas",
          "De 2 a 4 semanas",
          "De 4 a 8 semanas",
          "Más de 8 semanas",
          "No lo sé"
         ]
        },
        "q9": {
         "text": "Imagina una sola máquina de escritorio, más o menos del tamaño de una impresora A3, para el acabado de libros. Todavía no existe. Imprimiría color en los cantos, imprimiría color UV en las cubiertas, aplicaría foil sin necesidad de matrices, añadiría barniz selectivo en relieve, cortaría y hendería cartón para estuches y cajas, y personalizaría cada ejemplar. Para tu próxima edición especial, ¿qué elegirías con más probabilidad?",
         "options": [
          "Comprar mi propia máquina",
          "Recurrir a un artesano o servicio local que la tenga",
          "Compartir una máquina con otras personas o con un estudio",
          "Seguir con mi proveedor actual",
          "No hacer ediciones especiales",
          "No estoy seguro"
         ]
        },
        "q10": {
         "text": "Comprobación de precio para esa máquina. Responde en dólares estadounidenses. No hay respuestas correctas.",
         "fields": [
          "¿A qué precio sería tan barata que dudarías de su calidad?",
          "¿A qué precio te parecería una ganga, muy buena relación calidad-precio?",
          "¿A qué precio empezaría a parecerte cara, pero aún la considerarías?",
          "¿A qué precio sería demasiado cara como para considerarla?"
         ],
         "never": "No consideraría comprar una máquina así, sea cual sea el precio"
        },
        "q11": {
         "text": "¿Qué necesitarías ver antes de confiar en una marca nueva de hardware? Elige hasta tres.",
         "options": [
          "Muestras físicas que pueda tocar",
          "Un vídeo del proceso completo con libros reales",
          "Opiniones de personas como yo",
          "Garantía y política de devolución",
          "Servicio y soporte local",
          "Poder probarla antes de comprar",
          "Especificaciones y resultados de pruebas publicados",
          "Pago en cuotas",
          "Otro"
         ]
        },
        "q12": {
         "region": {
          "text": "¿En qué parte del mundo estás?",
          "options": [
           "Norteamérica",
           "América Latina",
           "Europa",
           "Oriente Medio y África",
           "China continental",
           "Resto de Asia y Oceanía",
           "Prefiero no decirlo"
          ]
         },
         "email": {
          "text": "Correo electrónico, si quieres recibir los resultados"
         }
        }
       }
      }
     }
    }
   },
   "ui": {
    "en": {
     "htmlLang": "en",
     "langName": "English",
     "surveyName": {
      "A": "Survey A: UV-printer owners and makers",
      "B": "Survey B: authors, small presses and bookbinders"
     },
     "back": "Back to the Colophon Edge Kit page",
     "required": "required",
     "optional": "optional",
     "qLabel": "Q{n}",
     "hintSingle": "Choose one.",
     "hintMulti": "Choose all that apply.",
     "hintMax": "Choose up to {n}.",
     "otherPlaceholder": "Please specify",
     "numberUnit": "US dollars",
     "numberLabel": "Amount in US dollars (USD)",
     "progress": "{done} of {total} required questions answered",
     "errRequired": "Please answer this question.",
     "errNumber": "Please enter a number, 0 or more.",
     "errVwMissing": "Please fill in all four amounts, or tick the box below.",
     "errVw": "Please check the order of your four answers",
     "errEmail": "This does not look like an e-mail address. Leave it empty to stay anonymous.",
     "errSummary": "Some answers need your attention. They are marked in red.",
     "sendTitle": "Send your answers",
     "privacyHead": "Privacy",
     "anonNote": "Your e-mail app will show your address to us; if you prefer to stay anonymous, use Copy and send from any address.",
     "btnMail": "Send answers by e-mail",
     "btnCopy": "Copy answers",
     "btnDownload": "Download answers (.txt)",
     "copyHelp": "Copy answers, then paste them into an e-mail to {email}. Do not change the lines.",
     "mailTooLong": "Your answers are too long for a ready-made e-mail link. Please use Copy answers and paste them into an e-mail to {email}, or download the .txt file and attach it.",
     "mailOpened": "Your e-mail app should have opened with the answers filled in. Nothing is sent until you press Send there. If nothing opened, use Copy answers.",
     "copied": "Copied. Now paste it into an e-mail to {email}.",
     "copyFailed": "Could not copy automatically. Select the text in the box below and copy it by hand.",
     "downloaded": "Saved as a text file. Attach it to an e-mail to {email}.",
     "previewTitle": "This is exactly what will be sent",
     "langSwitch": "Language",
     "noscript": "This survey needs JavaScript to run. Nothing is sent anywhere without your action.",
     "otherLabelColon": ":",
     "emailLabel": "E-mail address",
     "scrollTop": "Back to top",
     "noEmailConfigured": "The survey e-mail address is not set yet."
    },
    "zh-Hans": {
     "htmlLang": "zh-Hans",
     "langName": "中文",
     "surveyName": {
      "A": "问卷 A：UV 打印机用户与创客",
      "B": "问卷 B：作者、小型出版社与装订师"
     },
     "back": "返回 Colophon Edge Kit 主页",
     "required": "必填",
     "optional": "选填",
     "qLabel": "第 {n} 题",
     "hintSingle": "单选。",
     "hintMulti": "可多选。",
     "hintMax": "最多选 {n} 项。",
     "otherPlaceholder": "请说明",
     "numberUnit": "美元",
     "numberLabel": "金额（美元，USD）",
     "progress": "已回答 {done} / {total} 道必答题",
     "errRequired": "请回答这一题。",
     "errNumber": "请填写不小于 0 的数字。",
     "errVwMissing": "请填写全部四个金额，或勾选下方选项。",
     "errVw": "请检查四个答案的顺序",
     "errEmail": "这看起来不像邮箱地址。想保持匿名请留空。",
     "errSummary": "有些答案需要处理，已用红色标出。",
     "sendTitle": "发送你的答案",
     "privacyHead": "隐私",
     "anonNote": "你的邮件应用会向我们显示你的邮箱地址；如果想保持匿名，请使用“复制答案”，再从任意邮箱发送。",
     "btnMail": "通过邮件发送答案",
     "btnCopy": "复制答案",
     "btnDownload": "下载答案（.txt）",
     "copyHelp": "复制答案后，粘贴到发给 {email} 的邮件中。请不要修改其中的行。",
     "mailTooLong": "答案太长，无法生成现成的邮件链接。请使用“复制答案”并粘贴到发给 {email} 的邮件中，或下载 .txt 文件作为附件。",
     "mailOpened": "你的邮件应用应已打开，答案已填好。在那里点击“发送”之前不会发出任何内容。如果没有打开，请使用“复制答案”。",
     "copied": "已复制。现在请粘贴到发给 {email} 的邮件中。",
     "copyFailed": "无法自动复制。请选中下面框中的文字，手动复制。",
     "downloaded": "已保存为文本文件。请作为附件发到 {email}。",
     "previewTitle": "以下就是将要发送的全部内容",
     "langSwitch": "语言",
     "noscript": "本问卷需要 JavaScript 才能运行。未经你的操作，不会发送任何内容。",
     "otherLabelColon": "：",
     "emailLabel": "邮箱地址",
     "scrollTop": "回到顶部",
     "noEmailConfigured": "尚未设置问卷收件邮箱。"
    },
    "es": {
     "htmlLang": "es",
     "langName": "Español",
     "surveyName": {
      "A": "Encuesta A: propietarios de impresoras UV y makers",
      "B": "Encuesta B: autores, editoriales pequeñas y encuadernadores"
     },
     "back": "Volver a la página de Colophon Edge Kit",
     "required": "obligatoria",
     "optional": "opcional",
     "qLabel": "P{n}",
     "hintSingle": "Elige una opción.",
     "hintMulti": "Elige todas las que correspondan.",
     "hintMax": "Elige hasta {n}.",
     "otherPlaceholder": "Especifica",
     "numberUnit": "dólares estadounidenses",
     "numberLabel": "Cantidad en dólares estadounidenses (USD)",
     "progress": "{done} de {total} preguntas obligatorias respondidas",
     "errRequired": "Responde esta pregunta.",
     "errNumber": "Escribe un número igual o mayor que 0.",
     "errVwMissing": "Rellena las cuatro cantidades o marca la casilla de abajo.",
     "errVw": "Revisa el orden de tus cuatro respuestas",
     "errEmail": "Esto no parece una dirección de correo. Déjalo vacío para seguir en el anonimato.",
     "errSummary": "Hay respuestas que necesitan tu atención. Están marcadas en rojo.",
     "sendTitle": "Envía tus respuestas",
     "privacyHead": "Privacidad",
     "anonNote": "Tu aplicación de correo nos mostrará tu dirección; si prefieres seguir en el anonimato, usa Copiar y envíalo desde cualquier dirección.",
     "btnMail": "Enviar respuestas por correo",
     "btnCopy": "Copiar respuestas",
     "btnDownload": "Descargar respuestas (.txt)",
     "copyHelp": "Copia las respuestas y pégalas en un correo a {email}. No cambies las líneas.",
     "mailTooLong": "Tus respuestas son demasiado largas para un enlace de correo ya preparado. Usa Copiar respuestas y pégalas en un correo a {email}, o descarga el archivo .txt y adjúntalo.",
     "mailOpened": "Tu aplicación de correo debería haberse abierto con las respuestas ya escritas. No se envía nada hasta que pulses Enviar allí. Si no se abrió, usa Copiar respuestas.",
     "copied": "Copiado. Ahora pégalo en un correo a {email}.",
     "copyFailed": "No se pudo copiar automáticamente. Selecciona el texto del cuadro de abajo y cópialo a mano.",
     "downloaded": "Guardado como archivo de texto. Adjúntalo a un correo a {email}.",
     "previewTitle": "Esto es exactamente lo que se enviará",
     "langSwitch": "Idioma",
     "noscript": "Esta encuesta necesita JavaScript. No se envía nada a ningún sitio sin que tú lo hagas.",
     "otherLabelColon": ":",
     "emailLabel": "Dirección de correo",
     "scrollTop": "Volver arriba",
     "noEmailConfigured": "La dirección de correo de la encuesta aún no está configurada."
    }
   }
  };
  if (typeof module === 'object' && module.exports) { module.exports = D; } else { g.CEK_SURVEY_DATA = D; }
})(typeof globalThis !== 'undefined' ? globalThis : this);
