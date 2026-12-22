/**
 * /ai-app-rescue copy — from docs/copy-v1-hero-ai-rescue.md (Fable copywriter,
 * Chris Voss / tactical-empathy voice), with unverified claims softened.
 * Owner-verification list lives in that doc, section 4. Keep this file the only
 * source: the page and its FAQPage schema both read it.
 */

export interface Pain {
  quote: string;
  label: string;
}

export interface Offer {
  title: string;
  body: string;
}

export interface CheckItem {
  title: string;
  /** What can go wrong, in plain words with the real name of the thing. */
  body: string;
  /** How we test it. Starts with "We". */
  test: string;
}

export interface ExampleStage {
  label: 'What you see' | 'What we found' | 'What we changed' | 'How we proved it';
  body: string;
}

export const aiRescue = {
  seo: {
    title: 'AI App Rescue for Lovable, Bolt, Replit',
    description:
      'Built an app with Lovable, Bolt, Replit or Cursor and it’s stuck or not safe to launch? A senior engineer finds what’s wrong and fixes it. You own it.',
  },

  eyebrow: 'AI app rescue · for apps built with Lovable, Bolt, Replit, Cursor and similar tools',
  h1: 'You built the app. We help you finish it.',
  subhead:
    'When an app built with AI tools gets stuck, breaks, or doesn’t feel safe to launch, a senior engineer finds what’s actually wrong, fixes it, and shows you it works. You keep your app, your accounts, and your code.',
  signature: 'Built with AI. Verified by experience.',

  pains: [
    {
      quote: '“Every fix breaks something else.”',
      label: 'It sounds like you’ve been going in circles with the same bug for days.',
    },
    {
      quote: '“I’m burning credits and getting nowhere.”',
      label: 'It feels like you’re paying the tool to undo its own work.',
    },
    {
      quote: '“The payment goes through, but my customer is still on the free plan.”',
      label: 'It seems like people can pay you and not get what they paid for.',
    },
    {
      quote: '“People subscribe in the app, and it still shows them the paywall.”',
      label: 'It sounds like Apple or Google took the money and your app never found out.',
    },
    {
      quote: '“Login works for me. My users get sent back to the sign-in screen.”',
      label: 'It sounds like you can’t tell who is locked out, or how many.',
    },
    {
      quote: '“It works in preview. It breaks when it’s live.”',
      label: 'It looks finished right up until a real person uses it.',
    },
    {
      quote: '“I’m scared to launch.”',
      label: 'It sounds like you’re not sure what happens when strangers start putting real data in.',
    },
    {
      quote: '“I don’t know if my customers’ data is safe.”',
      label: 'It seems like nobody has ever told you plainly what is exposed and what isn’t.',
    },
  ] as Pain[],
  painsClose:
    'If you nodded at even one, you’re not behind. You’re at the point where almost every AI-built app gets stuck.',

  audit: {
    heading: 'What you’re probably thinking',
    fears:
      'You’re probably thinking a developer will look at your app and tell you to throw it away and start over. Or that we’ll judge the code because AI wrote it. Or that “a quick look” turns into a bill with no end. Or that giving someone access means losing control of the thing you built.',
    answers: [
      'Those are fair worries. Here is how we handle each one.',
      'We start from what you have. Rebuilding is the last option, and if we ever think it’s the right one, we say so and explain what we saw before you spend anything.',
      'We don’t judge the code. You took an idea to a working app without an engineering team. Most people never get that far.',
      'You get a written quote before any work starts. No hourly billing. It only changes if the scope changes, and you agree first.',
      'You stay the owner. We work with the least access the job needs, and that access comes off when the work is done.',
    ],
  },

  offers: [
    {
      title: 'Diagnose',
      body: 'We find out what’s actually happening. First we ask what should happen and what happens instead. Then we test it like a real user would and read the parts of the code that matter. You get a plain-language summary: what works, what doesn’t, what we couldn’t check, and what to do next.',
    },
    {
      title: 'Fix & launch',
      body: 'We fix what’s stopping you, at a scope and price you agreed to in writing. Then we prove it. For a payment bug, that means one charge, the right plan turned on, and access that’s still there after the user signs out and back in, on the web or inside an iPhone or Android app.',
    },
    {
      title: 'Keep it running',
      body: 'After launch, things still change: tools update, customers find new corners. If you want someone to call when that happens, we stay on. If you don’t, you leave with an app you understand better than before.',
    },
  ] as Offer[],
  honestLimit:
    'A review covers what we tested, not your whole app. We tell you exactly which steps we checked and which we didn’t.',

  // Backlog 4: a technical founder wants the real names (Supabase, RLS, Stripe, webhooks,
  // key rotation) and how each is tested. Only checks we actually run; no price here.
  checklist: {
    heading: 'What we check first',
    intro:
      'These are the places we see apps built with AI tools break. We check the ones your app actually uses. Not every app uses all of them.',
    items: [
      {
        title: 'Who can read and change your data.',
        body: 'On Supabase, every table needs Row Level Security turned on, with policies that let a signed-in user see and change only their own rows. AI tools often leave a table open to anyone who has the app’s public key, or let a user edit their own plan.',
        test: 'We sign in as one test user and try to read and change another test user’s rows, and try to upgrade our own plan from the browser. Then we try again signed out.',
      },
      {
        title: 'Secret keys in the wrong place.',
        body: 'The Supabase service_role key, the Stripe secret key, or an OpenAI key must never ship in the code that runs in the browser, or sit in your repository’s history.',
        test: 'We search the live site’s code, and the repository history if you’ve shared it. If a key leaked, we walk you through rotating it in your own dashboard: the new key goes into environment variables, the old one is revoked, and if the leaked key was built into a phone app, we plan the store update before the old key is revoked.',
      },
      {
        title: 'Payments that unlock the plan.',
        body: 'Stripe tells your app about a payment through a webhook. It has to be set up for live mode, check Stripe’s signature, and find the user by their Stripe customer, not by an email that can change.',
        test: 'We pay with a test card and have Stripe send the same event again: the event arriving twice changes nothing. The example below walks through it.',
      },
      {
        title: 'Sign-in on your real domain.',
        body: 'Supabase Auth only sends people back to the redirect URLs you have allowed. Anything else falls back to the Site URL, which AI tools often leave as localhost or the preview address. Google sign-in has its own settings in Google Cloud, and a consent screen left in “Testing” only lets in the people you listed.',
        test: 'We sign up, confirm the email, sign out, reset the password, sign in again, and sign in with Google, on the live domain, in a fresh browser.',
      },
      {
        title: 'Preview and live set up the same way.',
        body: 'Many “works in preview, breaks when it’s live” bugs are environment variables set in one place and missing in the other, or test keys left in production.',
        test: 'We compare each environment’s settings by name and by the visible prefix (sk_test_ or sk_live_), without copying the secret values themselves.',
      },
      {
        title: 'Subscriptions inside the iPhone or Android app.',
        body: 'The products in App Store Connect and Play Console have to match the app, the purchase has to actually unlock it, and “Restore purchases” has to work on a new phone.',
        test: 'We buy, cancel and restore with Apple sandbox accounts and Google Play license testers.',
      },
    ] as CheckItem[],
  },

  example: {
    heading: 'One example, start to finish',
    note: 'A composite of a common failure, not a client story. Your app’s problem will have its own details.',
    title: '“The payment goes through, but my customer is still on the free plan.”',
    stages: [
      {
        label: 'What you see',
        body: 'A customer pays. Stripe shows the charge. They sign in and still see the free plan, then email you asking where their money went.',
      },
      {
        label: 'What we found',
        body: 'The Stripe webhook was set up only in test mode, so live payments never reached the app. Even in test mode it looked the customer up by email, so anyone who paid with a different email was never matched. And it didn’t check Stripe’s signature, so anyone who found the address could have sent a fake “payment succeeded”.',
      },
      {
        label: 'What we changed',
        body: 'We set the webhook up for live mode, made it check Stripe’s signature, linked each user to their Stripe customer at checkout, and made a repeated event change nothing. Its signing secret went into environment variables, not the code.',
      },
      {
        label: 'How we proved it',
        body: 'In test mode, with a test card: one charge, the plan turned on once, the same event sent again with nothing changing, and the plan still there after the customer signed out and back in. Then we confirm the live-mode endpoint listens for the same events with its own signing secret set (we check it’s there, not what it is), and you watch your next real payment arrive in its delivery log.',
      },
    ] as ExampleStage[],
  },

  steps: [
    {
      title: 'A free 15-minute call',
      body: 'You show us the app and tell us, in your own words, what should happen and what happens instead. We listen before we diagnose. No prep needed.',
    },
    {
      title: 'A written quote',
      body: 'You get the scope and the price in writing. You can say no, or “not yet”. Nothing starts until you say yes.',
    },
    {
      title: 'We fix it and show you',
      body: 'We do the work with the access you chose to give. When it’s done, we walk you through the result, step by step, and remove our access.',
    },
  ] as Offer[],

  access: {
    heading: 'Your project. Your permissions. Your control.',
    intro: 'We ask for the least access the job needs. Nothing more.',
    items: [
      {
        title: 'An invitation, not a password.',
        body: 'You invite us as a collaborator, share read-only access to the one repository involved, or send a cleaned copy of the project. Not sure which? We help you choose on the call.',
      },
      {
        title: 'Never your personal passwords or secret keys.',
        body: 'If a form or an email from us ever asks for one, it isn’t us.',
      },
      {
        title: 'Test mode for payments.',
        body: 'We test charges with test accounts and test cards, and in-app purchases with Apple sandbox accounts and Google Play license testers. Never your real customers’ money.',
      },
      {
        title: 'You stay the owner.',
        body: 'The app, the accounts, the domain, and the code stay in your name. Access is a privilege, not ownership.',
      },
    ] as Offer[],
  },

  faqs: [
    {
      question: 'Do I have to leave Lovable, Bolt, or Replit?',
      answer:
        'No. We start from what you have. If moving part of it would save you money or risk, we explain what we saw and you decide.',
    },
    {
      question: 'Will you tell me to rebuild from scratch?',
      answer:
        'Rarely, and never as the opening move. Most stuck apps have a few specific problems, not a hopeless foundation. If a rebuild really is the cheaper path, you hear it with the reasons before you pay for anything.',
    },
    {
      question: 'Can you fix in-app subscriptions on iPhone and Android?',
      answer:
        'Yes. We run two apps of our own with in-app subscriptions on the App Store and Google Play, FlexDash and Tabla Jaladora, built on the RevenueCat SDK with its webhooks keeping our server in sync, so we know where AI-built ones usually break: the products set up in App Store Connect and Play Console, the purchase actually unlocking the app, “Restore purchases” on a new phone, the plan staying right on your server after a renewal, a refund, or a cancellation, and getting through App Review. We test with Apple sandbox accounts and Google Play license testers, never your customers’ money.',
    },
    {
      question: 'How much does it cost?',
      answer:
        'You get a written quote after a free 15-minute call. No hourly billing. The price depends on how many things need checking and fixing, and you see it before any work starts.',
    },
    {
      question: 'How long does it take?',
      answer:
        'It depends on what we find, so we won’t guess here. Your written quote includes the timeline. If something blocks us, such as missing access, we tell you and update it.',
    },
    {
      question: 'Do you use AI on my app?',
      answer:
        'Yes. AI is how we work faster, the same way you did. The difference is the “who”: a senior engineer with 10+ years of shipping software decides what to change, tests it, and stands behind it. Nothing is delivered that a person hasn’t verified.',
    },
    {
      question: 'What if you find nothing wrong?',
      answer:
        'Then you hear that, plainly, with the list of what we tested. It covers those tests, not the whole app. We won’t invent problems to sell a fix.',
    },
  ],

  close: {
    heading: 'Would it be a bad idea to find out what’s actually wrong?',
    body: 'Fifteen minutes. You show us where it’s stuck. We tell you what we think is going on, what we’d check first, and whether we’re the right people for it. If the answer is “not now”, that’s a fine answer.',
    small: 'We reply within 24 hours. No spam, no pressure. English or Spanish.',
  },
} as const;
