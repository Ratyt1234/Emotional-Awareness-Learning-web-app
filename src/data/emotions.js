export const EMOTIONS = [
  {
    id: 'joy',
    name: 'Joy',
    tone: 'joy',
    blurb: 'Lightness, warmth, something good',
    about:
      'Joy tells us something matters to us and is going well. Noticing it on purpose helps it last a little longer.',
    feelings: [
      {
        n: 'Content',
        d: 'A quiet sense that things are enough right now.',
        q: "What is one thing about this moment that you don't need to change?",
        t: 'Settle into enough',
        s: [
          'Let your shoulders drop and take one slow breath out.',
          'Name three things around you that feel fine just as they are.',
          'Silently say, “Right now, this is enough.”',
        ],
      },
      {
        n: 'Grateful',
        d: 'Appreciating something or someone that helped you.',
        q: 'Who or what made this possible, and would you like them to know?',
        t: 'Trace the gift',
        s: [
          "Picture the person or thing you're thankful for.",
          'Recall one specific detail of what they gave you.',
          'Think of one short sentence you could send or say to them.',
        ],
      },
      {
        n: 'Excited',
        d: 'Eager energy about something coming up.',
        q: 'What are you most looking forward to, and what is one small step toward it?',
        t: 'Channel the spark',
        s: [
          'Notice where the buzz sits in your body.',
          'Take three slow breaths so the energy stays steady.',
          'Choose one tiny action you can take today.',
        ],
      },
      {
        n: 'Proud',
        d: 'Feeling good about effort you made or growth you see.',
        q: "What did you do that was hard for you, even if others didn't notice?",
        t: 'Receive the credit',
        s: [
          'Sit or stand a little taller.',
          'Name the effort you put in, not only the result.',
          'Tell yourself, “I did that,” and let it land.',
        ],
      },
      {
        n: 'Hopeful',
        d: 'Believing something could get better or go well.',
        q: 'What gives this hope some footing? What is within your control?',
        t: 'Picture the next page',
        s: [
          'Imagine things going reasonably well a month from now.',
          'Notice one detail in that picture.',
          'Name one thing you can do that points toward it.',
        ],
      },
    ],
  },
  {
    id: 'sadness',
    name: 'Sadness',
    tone: 'sadness',
    blurb: 'Heaviness, loss, wanting comfort',
    about:
      'Sadness often shows up around loss or unmet hopes. It asks us to slow down and, often, to let someone be with us.',
    feelings: [
      {
        n: 'Lonely',
        d: 'Wanting connection that feels out of reach.',
        q: 'What kind of company do you miss: to be heard, to have fun, or just to have someone near?',
        t: 'One small reach',
        s: [
          'Place a hand on your chest and breathe out slowly.',
          'Think of one person who has been kind to you.',
          "Draft a short hello in your head. It doesn't need to explain anything.",
        ],
      },
      {
        n: 'Disappointed',
        d: "Something didn't turn out the way you hoped.",
        q: 'What were you hoping for, and what does that tell you about what you value?',
        t: 'Honor the hope',
        s: [
          'Say what you hoped would happen.',
          'Say what happened, without blaming yourself.',
          'Name one part of the hope you can still keep.',
        ],
      },
      {
        n: 'Grieving',
        d: 'Deep sorrow over losing someone or something important.',
        q: "What do you most miss? There's no schedule you need to keep.",
        t: 'Hold the memory gently',
        s: [
          'Feel your feet on the floor and your back supported.',
          'Bring to mind one small, particular memory.',
          'Let whatever comes be there. Breathe out longer than you breathe in.',
        ],
      },
      {
        n: 'Discouraged',
        d: 'Losing confidence that your effort will pay off.',
        q: 'What have you already managed that this feeling might be hiding?',
        t: 'Shrink the step',
        s: [
          'Name the thing that feels too big.',
          'Recall one time you got through something difficult.',
          'Pick a step so small it takes two minutes.',
        ],
      },
      {
        n: 'Empty',
        d: 'Feeling numb, flat, or disconnected.',
        q: 'When did you last feel a little more like yourself? What was around you then?',
        t: 'Wake the senses',
        s: [
          'Hold something with texture and describe it to yourself.',
          'Find five colors around you.',
          'Take a sip of water and notice its temperature.',
        ],
      },
    ],
  },
  {
    id: 'anger',
    name: 'Anger',
    tone: 'anger',
    blurb: 'Heat, tension, something unfair',
    about:
      "Anger often points to a boundary that was crossed or a need that isn't being met. Feeling it is different from acting on it.",
    feelings: [
      {
        n: 'Frustrated',
        d: "Something keeps blocking what you're trying to do.",
        q: "What are you trying to get done or get across? Is there another route?",
        t: 'Release and reroute',
        s: [
          'Squeeze your fists for five seconds, then let go. Repeat.',
          'State the goal in one plain sentence.',
          'Name one different way to try, or one person to ask.',
        ],
      },
      {
        n: 'Overwhelmed',
        d: "Too much at once, and it's coming out as irritation.",
        q: 'If only one thing could be handled today, which would it be?',
        t: 'Sort the pile',
        s: [
          'Breathe in for 4 counts and out for 6.',
          "List what's on your mind without solving any of it.",
          'Choose one for now. The rest can wait their turn.',
        ],
      },
      {
        n: 'Hurt',
        d: 'Anger protecting a tender spot after feeling wronged or dismissed.',
        q: 'Underneath the anger, what stung? What did you wish had happened?',
        t: 'Tend the sore spot',
        s: [
          'Rest a hand where you feel it most.',
          'Tell yourself, “That hurt, and it makes sense that I care.”',
          'Finish the sentence: “What I needed was…”',
        ],
      },
      {
        n: 'Jealous',
        d: 'Fear of losing something to someone, or wanting what they have.',
        q: 'What is this feeling showing you that you want or want to protect?',
        t: 'Turn it into information',
        s: [
          'Notice the comparison without scolding yourself for it.',
          'Name the thing you want: recognition, closeness, security.',
          'Pick one way to build it in your own life.',
        ],
      },
      {
        n: 'Resentful',
        d: 'Lingering anger about something that still feels unfair.',
        q: 'Is there a boundary or conversation that has been waiting?',
        t: 'Set it down for a minute',
        s: [
          'Imagine putting the story on a table in front of you.',
          'Name what felt unfair in one sentence.',
          'Ask: what would help, a request, a limit, or time?',
        ],
      },
    ],
  },
  {
    id: 'fear',
    name: 'Fear',
    tone: 'fear',
    blurb: 'Unease, alertness, what if',
    about:
      "Fear is the body's alarm. It's useful for real danger, and it also rings for uncertainty and social situations.",
    feelings: [
      {
        n: 'Anxious',
        d: 'Worry about something that might happen.',
        q: 'What is the worry predicting? What is more likely to happen?',
        t: '5-4-3-2-1 grounding',
        s: [
          'Name 5 things you can see and 4 you can feel.',
          'Name 3 sounds, 2 smells and 1 taste.',
          'Breathe out slowly and notice that you are here, now.',
        ],
      },
      {
        n: 'Nervous',
        d: 'Jittery anticipation before something that matters.',
        q: 'Why does this matter to you? Can some of the jitters count as readiness?',
        t: 'Box breathing',
        s: [
          'Breathe in for 4 counts, hold for 4.',
          'Breathe out for 4 counts, hold for 4.',
          'Repeat once more, then say, “I can be nervous and still do this.”',
        ],
      },
      {
        n: 'Insecure',
        d: "Doubting whether you're good enough or accepted.",
        q: 'What would you say to a friend who had this same doubt?',
        t: 'Borrow a kind voice',
        s: [
          'Notice the harsh sentence your mind is repeating.',
          'Rewrite it the way a good friend would say it.',
          'Say the kinder version twice, slowly.',
        ],
      },
      {
        n: 'Helpless',
        d: 'Feeling like nothing you do will make a difference.',
        q: 'Which parts are yours to influence, which are not, and who could help?',
        t: 'Two circles',
        s: [
          'Picture a small circle inside a large one.',
          'Put what you can control in the small circle.',
          'Choose one item there. Let the outer ones rest.',
        ],
      },
      {
        n: 'Dread',
        d: 'A heavy sense that something bad is coming, even without a clear reason.',
        q: 'Is there a specific thing under this, or is your body simply on high alert?',
        t: 'Cool and anchor',
        s: [
          'Splash or hold something cool, or press your palms to a cool surface.',
          'Push your feet into the floor and feel it push back.',
          "Say today's date and where you are.",
        ],
      },
    ],
  },
  {
    id: 'surprise',
    name: 'Surprise',
    tone: 'surprise',
    blurb: 'A jolt, something unexpected',
    about:
      'Surprise is a brief reset that turns our attention to something new. It can tip into delight or distress, so a pause helps.',
    feelings: [
      {
        n: 'Amazed',
        d: 'Wonder at something remarkable.',
        q: "What about this widened your view of what's possible?",
        t: 'Savor the wonder',
        s: [
          'Pause and picture the moment again.',
          'Notice one detail you almost missed.',
          'Think of who you would enjoy telling.',
        ],
      },
      {
        n: 'Confused',
        d: "Things don't add up yet.",
        q: 'What do you know for sure, and what one question would help most?',
        t: 'Known and unknown',
        s: [
          "Take one slow breath. You don't have to understand it all yet.",
          'List two things you know.',
          "Write down the one question you'd ask first.",
        ],
      },
      {
        n: 'Shocked',
        d: 'Stunned by sudden news or an event.',
        q: 'What do you need in the next hour: information, company, or rest?',
        t: 'Steady first',
        s: [
          'Sit down and feel the support under you.',
          'Breathe out as if cooling a hot drink, three times.',
          'Name one person you can contact if you need to.',
        ],
      },
      {
        n: 'Curious',
        d: 'Pulled to find out more.',
        q: 'What would you like to discover, and where could you start?',
        t: 'Follow the thread',
        s: [
          'Name what caught your attention.',
          'Ask three questions about it.',
          'Pick one to look into.',
        ],
      },
      {
        n: 'Unsettled',
        d: 'An unexpected change has left you off balance.',
        q: 'What has changed, and what has stayed the same?',
        t: 'Find what holds',
        s: [
          'Press your feet down and lengthen your spine.',
          'Name three things in your life that are unchanged.',
          'Choose one familiar routine to do today.',
        ],
      },
    ],
  },
  {
    id: 'disgust',
    name: 'Disgust',
    tone: 'disgust',
    blurb: 'Pushing away, this is not okay',
    about:
      'Disgust helps us steer away from what seems harmful or goes against our values.',
    feelings: [
      {
        n: 'Disapproving',
        d: 'Something goes against what you believe is right.',
        q: 'Which value of yours is being touched here?',
        t: 'Name the value',
        s: [
          'Breathe out and relax your face.',
          'Finish the sentence: “I care about…”',
          'Choose one way to act on that value yourself.',
        ],
      },
      {
        n: 'Repulsed',
        d: 'A strong urge to get away from something unpleasant.',
        q: "Can you create some distance, physically or by changing what you're looking at?",
        t: 'Clear the palate',
        s: [
          'Look away and find something pleasant to rest your eyes on.',
          'Take a sip of water or breathe fresh air.',
          'Shake out your hands and roll your shoulders.',
        ],
      },
      {
        n: 'Uncomfortable',
        d: 'Something feels off and you want to pull back.',
        q: 'What is your discomfort asking you to notice? Is there a limit to set?',
        t: 'Check your boundary',
        s: [
          'Notice where your body tightens.',
          'Ask, “What am I okay with, and what am I not?”',
          'Practice one sentence: “I\'d rather not.”',
        ],
      },
      {
        n: 'Disappointed in myself',
        d: 'Wincing at something you said or did.',
        q: 'What would you like to do next time? You can regret an action without rejecting yourself.',
        t: "Repair, don't punish",
        s: [
          'Say what happened, plainly.',
          'Add, “People make mistakes, including me.”',
          'Name one repair or one thing to try next time.',
        ],
      },
      {
        n: 'Fed up',
        d: "Tired of something you've put up with too long.",
        q: 'What have you been tolerating, and what small change would ease it?',
        t: 'Draw a small line',
        s: [
          'Take a long breath out with a sigh.',
          "Name the thing you're done with.",
          'Decide on one small limit or change.',
        ],
      },
    ],
  },
];

export const BODY = [
  {
    id: 'anger',
    label: 'Anger',
    zones: ['head', 'jaw', 'chest', 'hands'],
    text: 'Warm face, tight jaw, fast heartbeat, clenched hands.',
  },
  {
    id: 'fear',
    label: 'Fear',
    zones: ['chest', 'stomach', 'legs', 'hands'],
    text: 'Racing heart, fluttery stomach, cool or sweaty hands, restless legs.',
  },
  {
    id: 'sadness',
    label: 'Sadness',
    zones: ['head', 'throat', 'chest', 'arms'],
    text: 'Heavy eyes, lump in the throat, ache in the chest, low-energy limbs.',
  },
  {
    id: 'joy',
    label: 'Joy',
    zones: ['jaw', 'chest'],
    text: 'Relaxed smile, open and warm chest, light movement.',
  },
  {
    id: 'disgust',
    label: 'Disgust',
    zones: ['jaw', 'throat', 'stomach'],
    text: 'Wrinkled nose, tight throat, queasy stomach, leaning away.',
  },
  {
    id: 'surprise',
    label: 'Surprise',
    zones: ['head', 'throat', 'chest'],
    text: 'Raised eyebrows, a quick breath in, a jump in heartbeat.',
  },
];

export const INTENSITY = [
  'Barely there',
  'Mild',
  'Noticeable',
  'Strong',
  'Very strong',
];

export const RISK =
  /suicid|kill (myself|me)|end (my life|it all)|self.?harm|hurt(ing)? myself|cut(ting)? myself|want to die|better off dead|don.?t want to (live|be here|be alive)/i;

export const WELLNESS_QUOTES = [
  {
    text: 'Between stimulus and response there is a space. In that space is our power to choose our response.',
    author: 'Viktor Frankl',
  },
  {
    text: 'Naming an emotion does not make it disappear — it turns a storm into weather you can observe.',
    author: 'Feelings, Named',
  },
  {
    text: 'Feelings are visitors. Let them arrive, deliver their message, and move along in their own time.',
    author: 'Mindful Reflection',
  },
  {
    text: 'You do not have to fix every feeling right away. Sometimes noticing it clearly is already enough.',
    author: 'Calm Practice',
  },
  {
    text: 'Awareness is the gentle pause that lets curiosity replace judgment.',
    author: 'Emotional Literacy',
  },
  {
    text: 'When you soften toward what you feel, your body no longer has to shout to be heard.',
    author: 'Somatic Wisdom',
  },
  {
    text: 'Small moments of noticing add up to a steadier relationship with yourself.',
    author: 'Daily Check-In',
  },
];

export const byId = (id) => EMOTIONS.find((e) => e.id === id);
