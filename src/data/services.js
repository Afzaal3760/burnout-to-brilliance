import benefitEnergy from '../assets/benefit-energy.jpg'
import benefitCalm from '../assets/benefit-calm.jpg'
import benefitHealth from '../assets/benefit-health.jpg'
import stepRestore from '../assets/step-restore.jpg'
import stepRebalance from '../assets/step-rebalance.jpg'
import stepRenew from '../assets/step-renew.jpg'

export const transformItems = [
  { from: 'Exhaustion', to: 'Energy' },
  { from: 'Overwhelm', to: 'Balance' },
  { from: 'Survival Mode', to: 'Vitality' },
  { from: 'Burnout', to: 'Brilliance' },
]

export const benefits = [
  {
    num: '01',
    title: 'Restored Energy',
    text: 'Fuel your body properly without extreme diets.',
    image: benefitEnergy,
    alt: 'A nourishing breakfast plate with avocado toast, eggs and fresh fruit',
  },
  {
    num: '02',
    title: 'Reduced Overwhelm',
    text: 'Simple, actionable routines that fit your busy life.',
    image: benefitCalm,
    alt: 'A woman meditating at sunrise by the sea',
  },
  {
    num: '03',
    title: 'Lasting Health',
    text: 'Sustainable habits from which you can see real change.',
    image: benefitHealth,
    alt: 'Walking trainers on a grassy path in golden morning light',
  },
]

export const steps = [
  {
    step: 'Step One',
    title: 'Restore',
    text: 'Support your body with nourishing food and simple lifestyle changes to improve energy and vitality.',
    image: stepRestore,
    alt: 'Fresh fruit and watermelon slices',
  },
  {
    step: 'Step Two',
    title: 'Rebalance',
    text: 'Learn practical ways to manage stress and build resilience.',
    image: stepRebalance,
    alt: 'A woman resting peacefully under a blossom tree',
  },
  {
    step: 'Step Three',
    title: 'Renew',
    text: 'Create healthier habits and reconnect with what matters most so you can thrive without burning out.',
    image: stepRenew,
    alt: 'Two people walking barefoot along a beach at sunrise',
  },
]

export const packages = [
  {
    id: 'restore',
    tag: '4 Weeks · One to One',
    title: 'The Restore Package',
    blurb: 'Support for stress, fatigue and early burnout. Rebuild your energy and wellbeing.',
    price: '£495',
    per: '/ package',
    items: [
      '4 weeks of one-to-one sessions',
      '90-minute initial consultation',
      'Personalised nutrition and lifestyle plan',
      'Stress and energy assessment',
      'Tools for sleep, energy and resilience',
      'Email support between sessions',
      'Progress review and next steps',
    ],
    cta: 'Start with Restore',
    featured: false,
    interest: 'The Restore Package (£495)',
  },
  {
    id: 'renew',
    tag: '8 Weeks · Most Transformative',
    title: 'The Renew Package',
    blurb: 'An 8-week programme to recover from burnout, restore balance and build resilience.',
    price: '£890',
    per: '/ package',
    items: [
      '8 weeks of one-to-one support',
      '90-minute initial consultation',
      '7 follow-up sessions',
      'Personalised nutrition and lifestyle plan',
      'Burnout recovery strategies',
      'Mindset and personal development coaching',
      'Ongoing accountability',
      'Email support between sessions',
    ],
    cta: 'Start with Renew',
    featured: true,
    interest: 'The Renew Package (£890)',
  },
]

export const hours = [
  { day: 'Tuesday', time: '8:00am to 4:00pm' },
  { day: 'Wednesday', time: '11:00am to 7:00pm' },
  { day: 'Thursday', time: '11:00am to 7:00pm' },
  { day: 'Friday', time: '8:00am to 3:00pm' },
]

export const interests = [
  'Free 15 minute chat',
  'The Restore Package (£495)',
  'The Renew Package (£890)',
  'Not sure yet, please advise',
]
