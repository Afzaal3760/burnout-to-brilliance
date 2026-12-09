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
    blurb:
      'For those experiencing stress, fatigue or the early signs of burnout. Slow down, replenish your energy and create a strong foundation for optimum health and wellbeing.',
    price: '£495',
    per: '/ package',
    items: [
      '4 weeks of hourly one to one sessions',
      'Initial 90 minute consultation',
      'Personalised nutrition and lifestyle recommendations',
      'Stress and energy assessment',
      'Practical tools for better sleep, energy and resilience',
      'Email support between sessions',
      'Follow up session to review progress and next steps',
    ],
    cta: 'Start with Restore',
    featured: false,
    interest: 'The Restore Package (£495)',
  },
  {
    id: 'renew',
    tag: '8 Weeks · Most Transformative',
    title: 'The Renew Package',
    blurb:
      'Move beyond burnout and create lasting change, for those ready to restore balance, strengthen resilience and reconnect with what matters most.',
    price: '£890',
    per: '/ package',
    items: [
      'Eight weeks of one to one support (in person or online)',
      '90 minute initial consultation',
      'Seven follow up sessions',
      'Personalised nutrition and lifestyle support',
      'Stress and burnout recovery strategies',
      'Personal development and mindset coaching',
      'Ongoing accountability and encouragement',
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
