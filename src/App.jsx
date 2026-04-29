import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion, animate, useInView } from 'framer-motion'
import {
  Apple,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Menu,
  Star,
  XCircle,
  Plus,
} from 'lucide-react'

import p1Details from './assets/product-1-details.webp'
import p2Details from './assets/product-2-details.webp'
import p4Details from './assets/product-4-details.webp'
import p5Details from './assets/product-5-details.webp'
import p6Details from './assets/product-6-details.webp'
import p7Details from './assets/product-7-details.webp'
import p8Details from './assets/product-8-details.webp'
import gradeaRaw from './assets/gradea-raw.webp'
import strawberryVanilla from './assets/strawberry-vanilla.webp'

import p4Image from './assets/product-4.webp'
import p5Image from './assets/product-5.webp'
import p6Image from './assets/product-6.webp'
import p7Image from './assets/product-7.webp'
import p8Image from './assets/product-8.webp'
import p9Image from './assets/product-9.webp'

function AnimatedScore({ value, duration = 2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: 'easeOut',
        onUpdate(v) {
          setCurrent(Math.round(v))
        },
      })
      return controls.stop
    }
  }, [isInView, value, duration])

  return <span ref={ref}>{current}</span>
}

const siteOrigin = 'https://www.oliveapp.com'
const appStoreUrl =
  'https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789'
const signupUrl = 'https://signup.oliveapp.com/olive-onboarding/'

const asset = (path) => `${siteOrigin}${path}`
const oliveLogoFallback =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><ellipse cx='20' cy='23' rx='11' ry='13' fill='%23ffffff'/><path d='M20 8c0-3 2-5 5-5' stroke='%23ffffff' stroke-width='2.5' stroke-linecap='round' fill='none'/></svg>"
const footerInlineLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="56" fill="none"><path fill="#AEB93E" d="M67.292 29.114c-.83-.261-6.12 2.482-6.4 3.606-.282 1.124 9.844 21.566 10.817 21.996.973.43 4.86.382 5.319 0 .459-.382 10.975-20.863 10.632-21.996-.342-1.133-5.433-4.947-7.083-3.606-1.65 1.342-6.614 13.342-6.614 13.342s-5.841-13.08-6.671-13.342Z"></path><path fill="#AEB93E" fill-rule="evenodd" d="M99.232 44.531c-1.098-.02-2.097-.038-2.885-.038 0 .713.406 1.968 3.232 2.52 1.891.369 4.485-.33 6.195-.79.846-.229 1.476-.398 1.697-.351.665.142 3.803 4.183 2.662 6.37-1.141 2.187-14.12 4.992-19.158-.57-5.04-5.562-5.135-12.598-1.712-17.352S96.87 28.9 99.96 28.9c3.089 0 6.914.507 10.173 4.612 3.258 4.105.387 10.366-.856 10.696-1.785.474-6.446.389-10.045.323Zm-2.886-4.65c.27-1.077 1.433-3.047 3.899-3.232 3.15-.236 2.815 1.934 2.639 3.071l-.025.162h-6.513Z" clip-rule="evenodd"></path><path fill="#AEB93E" d="M42.507 16.645c-.5-.957-7.223-.066-7.597.559-.373.624.873 36.325 1.104 36.684.232.359 12.586.303 12.963 0 .378-.303.474-6.344 0-6.906-.473-.563-5.898-.56-5.898-.56s-.073-28.82-.572-29.777Z"></path><g filter="url(#a)"><path fill="#FFFA6B" fill-opacity="0.33" d="M37.598 19.093c1.223-.191 2.15-.764 2.069-1.28-.08-.515-1.138-.778-2.36-.587-1.224.191-2.15.764-2.07 1.28.081.515 1.138.778 2.36.587Z"></path></g><path fill="#AEB93E" d="M58.66 30.517c-1.105-.814-6.569-1.104-7.673 0-1.105 1.105-.698 21.857 0 23.077.697 1.221 6.568.93 7.673 0 1.104-.93 1.104-22.263 0-23.077ZM58.66 18.296c-1.105-.814-6.569-1.105-7.673 0-1.105 1.104-.698 6.874 0 8.094.697 1.221 6.568.93 7.673 0 1.104-.93 1.104-7.28 0-8.094Z"></path><g filter="url(#b)"><path fill="#FFFA6B" fill-opacity="0.33" d="M53.937 20.065c1.414-.178 2.507-.743 2.441-1.26-.065-.518-1.264-.792-2.678-.614-1.414.179-2.507.743-2.442 1.26.065.518 1.265.793 2.679.614Z"></path></g><g filter="url(#c)"><path fill="#FFFA6B" fill-opacity="0.33" d="M64.426 33.084c1.324-.528 2.24-1.348 2.047-1.833-.193-.484-1.423-.449-2.747.079-1.324.528-2.24 1.349-2.047 1.833.193.485 1.423.45 2.747-.078Z"></path></g><g filter="url(#d)"><path fill="#FFFA6B" fill-opacity="0.33" d="M81.46 32.372c.902-1.104 1.306-2.266.902-2.596-.404-.33-1.463.297-2.365 1.4-.902 1.104-1.305 2.266-.901 2.597.403.33 1.462-.298 2.364-1.401Z"></path></g><g filter="url(#e)"><path fill="#FFFA6B" fill-opacity="0.33" d="M94.656 33.421c1.804-1.151 2.95-2.58 2.56-3.191-.39-.611-2.169-.173-3.973.978-1.803 1.152-2.95 2.58-2.56 3.191.39.611 2.17.173 3.973-.978Z"></path></g><g filter="url(#f)"><path fill="#FFFA6B" fill-opacity="0.33" d="M53.977 32.324c1.41-.217 2.487-.81 2.407-1.326-.079-.515-1.285-.758-2.694-.54-1.408.216-2.486.81-2.407 1.325.08.516 1.286.758 2.694.541Z"></path></g><path stroke="#B47E54" stroke-linecap="round" stroke-width="2.289" d="M15.293 9.588c1.002 1.863 1.609 3.238 1.465 5.681"></path><path fill="#AEB93E" d="M16.541 55.417c-22.573 0-21.34-40.065 0-40.065 21.342 0 22.574 40.065 0 40.065Z"></path><path fill="#000" fill-opacity="0.17" d="M32.987 34.531c0 11.535-4.037 20.886-16.446 20.886-5.239 0-8.986-1.667-11.566-4.46 3.245 1.431 7.76 2.767 12.719 2.322 4.96-.446 12.473-2.323 15.293-18.748Z"></path><path fill="#AEB93E" d="M29.187 1.47c-.69-1.232-5.707-1.476-8.535 0-2.827 1.476-4.14 4.977-3.938 8.085 1.647.489 3.724.978 7.2-.48 3.476-1.46 5.73-5.818 5.273-7.605Z"></path><path fill="#8F9838" d="M26.942 2.683c.23-.621-5.117 4.356-9.79 6.006 0 0 3.512-.616 5.526-2.05 2.014-1.433 3.86-2.857 4.264-3.956Z"></path><path fill="#2D2D2D" d="M10.377 27.439c3.408 0 3.408 5.801 0 5.801s-3.408-5.802 0-5.802ZM22.705 27.439c3.408 0 3.408 5.801 0 5.801-3.322 0-3.43-5.802 0-5.802Z"></path><path stroke="#2D2D2D" stroke-linecap="round" stroke-width="0.954" d="M14.669 33.078c.917 1.407 3.15 1.315 3.985-.103"></path><path fill="#D9D9D9" d="M11.692 29.636a.722.722 0 1 0 0-1.444.722.722 0 0 0 0 1.444ZM24.035 29.636a.722.722 0 1 0 0-1.444.722.722 0 0 0 0 1.444Z"></path><defs><filter id="a" width="6.462" height="4.014" x="34.221" y="16.153" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter><filter id="b" width="7.148" height="4.006" x="50.244" y="17.125" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter><filter id="c" width="6.868" height="4.617" x="60.642" y="29.899" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter><filter id="d" width="5.602" height="6.194" x="77.927" y="28.677" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter><filter id="e" width="8.707" height="6.743" x="89.596" y="28.943" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter><filter id="f" width="7.132" height="4.048" x="50.268" y="29.367" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_275_66" stdDeviation="0.506"></feGaussianBlur></filter></defs></svg>`

const navItems = [
  { label: 'Solutions', href: '#', hasCaret: true },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '/blogs', hasCaret: true },
  { label: 'Restaurants', href: '/restaurants' },
  { label: 'Food', href: '/foods', hasCaret: true },
]

const trustedAvatars = [
  asset('/assets/images/testimonials/meghan-l.png'),
  asset('/assets/images/testimonials/tina-b.png'),
  asset('/assets/images/testimonials/lila-m.png'),
  asset('/assets/images/testimonials/meghan-l.png')
]

const foodCards = [
  {
    title: 'Organic Bagels',
    image: asset('/assets/images/how-to/slider/product-1.png'),
    detailsImage: p1Details,
    tilt: '-8deg',
  },
  {
    title: 'Cocao-nectar Bar, Oregon Peppermint',
    image: asset('/assets/images/how-to/slider/product-2.png'),
    detailsImage: p2Details,
    tilt: '4deg',
  },
  {
    title: 'Strawberry Vanilla Sparkling Tonic',
    image: asset('/assets/images/how-to/slider/product-3.png'),
    detailsImage: strawberryVanilla,
    tilt: '-4deg',
  },
  {
    title: 'Fig and Olive Crackers',
    image: p4Image,
    detailsImage: p4Details,
    tilt: '9deg',
  },
  {
    title: 'San Pellegrino Sparkling Natural Mineral Water',
    image: p5Image,
    detailsImage: p5Details,
    tilt: '-3deg',
  },
  {
    title: 'Sea Salt & Vinegar Potato Crisps',
    image: p6Image,
    detailsImage: p6Details,
    tilt: '7deg',
  },
  {
    title: 'Larabar Chocolate Chip Cookie Dough Fruit & Nut Bar',
    image: p7Image,
    detailsImage: p7Details,
    tilt: '-7deg',
  },
  {
    title: 'Sourlittles',
    image: p8Image,
    detailsImage: p8Details,
    tilt: '6deg',
  },
  {
    title: 'Gradea Raw Pure Jersey Milk',
    image: p9Image,
    detailsImage: gradeaRaw,
    tilt: '-5deg',
  }
]

const recipes = [
  'Veggie Spaghetti Squash',
  'Chhole (Chickpea Curry)',
  'Lentil and Spinach Soup',
  'Stuffed Bell Peppers with Rice',
  'Mediterranean Quinoa Salad',
]

const positives = [
  'Cholesterol-Free',
  'High Fibre',
  'No MSG',
  'Organic Ingredients',
  'Low PFAS',
  'Plant-Based',
  'Gluten-Free',
  '100% Whole Grain',
  'Non-GMO',
  'Rich in Antioxidants',
]

const negatives = [
  'Artificial Colors',
  'Sodium Nitrite',
  'TBHQ',
  'Monosodium Glutamate',
  'Potassium Sorbate',
  'BHA',
  'Carrageenan',
  'Potassium Bromate',
  'Aspartame',
  'Saccharin',
  'Palm Oil',
  'Sodium Benzoate',
  'Xanthan Gum',
]

const testimonials = [
  {
    name: 'Megan L.',
    avatar: asset('/assets/images/testimonials/meghan-l.png'),
    quote:
      "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
  },
  {
    name: 'Tina B.',
    avatar: asset('/assets/images/testimonials/tina-b.png'),
    quote:
      "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
  },
  {
    name: 'Lila M.',
    avatar: asset('/assets/images/testimonials/lila-m.png'),
    quote:
      "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.",
  },
]

const pricingPlans = [
  {
    label: 'monthly',
    price: '14.99',
    suffix: '/monthly',
    accent: 'light',
    features: [
      'Unlimited Scans',
      'Unlimited Database Searches',
      'Comprehensive Lab-Testing Data',
    ],
  },
  {
    label: 'yearly',
    price: '99.99',
    compareAt: '179.88',
    suffix: '/yearly',
    accent: 'dark',
    features: [
      'Everything in monthly plan',
      'Get 7 months free',
      '60% Savings',
    ],
  },
]

const heroPhoneProducts = foodCards

const protectionSlides = [
  {
    title: 'Slide 1',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2940&auto=format&fit=crop',
  },
  {
    title: 'Slide 2',
    image: 'https://images.unsplash.com/photo-1605522561233-768ad7a8fabf?q=80&w=2940&auto=format&fit=crop',
  },
  {
    title: 'Slide 3',
    image: 'https://images.unsplash.com/photo-1576867757603-05b134ebc379?q=80&w=2940&auto=format&fit=crop',
  },
  {
    title: 'Slide 4',
    image: asset('/assets/images/showcase.jpeg'),
  },
]

const faqItems = [
  'What is the Food Scanner App and how does it work?',
  'How does Olive ensure the accuracy of the Food Scanner App results?',
  'Which products can I scan with the Food Scanner App?',
  "Can the Food Scanner App be customized to my family's dietary needs?",
  'Is my data secure when I use the Olive?',
  'When will the Android version of the Food Scanner App be available?',
]

const oliveTools = [
  'Explore Foods',
  'Allergy Scanner App',
  'Gluten Free Scanner',
  'Dairy Free App',
  'Food Ingredient Checker',
]

const aboutLinks = ['Blog', 'Email us', 'Contact us']

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

function FadeIn({ children, className = '', delay = 0, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function Marquee({ items, renderItem, reverse = false, duration = '30s', className = '' }) {
  const loopItems = [...items, ...items]

  return (
    <div className={`marquee ${className}`}>
      <div
        className={`marquee__track${reverse ? ' marquee__track--reverse' : ''}`}
        style={{ '--duration': duration }}
      >
        {loopItems.map((item, index) => renderItem(item, index))}
      </div>
    </div>
  )
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState(null)

  const handleMouseEnter = (menu) => setActiveMegaMenu(menu)
  const handleMouseLeave = () => setActiveMegaMenu(null)

  return (
    <header className="site-header" onMouseLeave={handleMouseLeave}>
      <a className="site-logo" href="/" aria-label="Olive home" style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={asset('/assets/images/olive.svg')}
          alt="Olive"
          onError={(e) => {
            e.currentTarget.src = oliveLogoFallback
          }}
        />
        <span style={{ fontSize: '1.4rem', fontWeight: 900, marginLeft: '6px', letterSpacing: '-0.03em', color: 'inherit' }}>Olive</span>
      </a>

      <nav className="site-nav">
        {navItems.map((item) => {
          const isSolutions = item.label === 'Solutions';
          const isBlog = item.label === 'Blog';
          const isFood = item.label === 'Food';
          const hasDropdown = isSolutions || isBlog || isFood;

          return (
            <div 
              key={item.label} 
              className="nav-item" 
              style={{ position: 'relative', display: 'flex', alignItems: 'center', height: '100%' }}
              onMouseEnter={() => hasDropdown && handleMouseEnter(item.label)}
            >
              <a
                href={item.href}
                className={`site-nav__link${activeMegaMenu === item.label ? ' site-nav__link--active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', height: '100%', padding: '8px 12px', marginLeft: '-12px', borderRadius: '12px', transition: 'background-color 0.2s' }}
              >
                {item.label}
                {hasDropdown && (
                  <ChevronDown 
                    size={14} 
                    className="nav-caret" 
                    style={{ 
                      transition: 'transform 0.2s ease',
                      transform: activeMegaMenu === item.label ? 'rotate(180deg)' : 'rotate(0)'
                    }} 
                  />
                )}
              </a>

              {/* Mega Menus */}
              <AnimatePresence>
                {hasDropdown && activeMegaMenu === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="mega-menu-dropdown"
                    style={{
                      left: 0,
                      transform: 'translateX(0)'
                    }}
                  >
                    {isSolutions && (
                      <div className="mega-menu-content split-solutions">
                        <div className="mega-menu-links solutions-grid">
                          <a href="#" className="mega-link-card">
                            <img src={asset('/assets/images/icons/jar.svg')} alt="Allergy" className="mega-icon-img" onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23e8b04a" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="8" width="12" height="14" rx="2"/><path d="M7 4h10v4H7z"/></svg>' }} />
                            <div>
                              <strong>Allergy Scanning</strong>
                              <p>Scan groceries and even bottled water to reveal hidden ingredients</p>
                            </div>
                          </a>
                          <a href="#" className="mega-link-card">
                            <img src={asset('/assets/images/icons/wheat.svg')} alt="Gluten" className="mega-icon-img" onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23f7d154" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L12 14L9 8L12 2Z"/></svg>' }} />
                            <div>
                              <strong>Gluten Free Scanning</strong>
                              <p>Wheat, barley, rye, or their derivatives, the scanner flags any gluten-containing ingredients</p>
                            </div>
                          </a>
                          <a href="#" className="mega-link-card">
                            <img src={asset('/assets/images/icons/milk.svg')} alt="Dairy" className="mega-icon-img" onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23f4f4f2" stroke="%23ccc" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="7" width="10" height="14" rx="1"/><path d="M7 7l5-4 5 4"/></svg>' }} />
                            <div>
                              <strong>Dairy and Lactose Scanning</strong>
                              <p>Detect common dairy-derived ingredients like casein, whey, lactose, and more</p>
                            </div>
                          </a>
                          <a href="#" className="mega-link-card">
                            <img src={asset('/assets/images/icons/checklist.svg')} alt="Ingredients" className="mega-icon-img" onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" stroke="%239ed162" stroke-width="2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 6h10M9 12h10M9 18h10M5 6v.01M5 12v.01M5 18v.01"/></svg>' }} />
                            <div>
                              <strong>Ingredient Checking</strong>
                              <p>Decode complex ingredient labels in seconds, with easy-to-understand alerts.</p>
                            </div>
                          </a>
                        </div>
                        <div className="mega-menu-featured">
                          <img src={asset('/assets/images/showcase.jpeg')} alt="Featured" className="solutions-featured-img" />
                          <div className="solutions-featured-overlay">
                            <strong>Modern-Day Miracle in<br/>Salinas, California</strong>
                            <ArrowRight size={20} color="#fff" />
                          </div>
                        </div>
                      </div>
                    )}

                    {isBlog && (
                      <div className="mega-menu-content split-blog">
                        <a href="#" className="mega-blog-item">
                          <img src={asset('/assets/images/showcase.jpeg')} alt="Blog 1" />
                          <div className="mega-blog-text">
                            <strong>Modern-Day Miracle in Salinas, California</strong>
                            <p>One author's journey from faith-based organic advocacy to witnessing a...</p>
                          </div>
                        </a>
                        <a href="#" className="mega-blog-item">
                          <img src={asset('/assets/images/how-to/slider/product-1.png')} alt="Blog 2" />
                          <div className="mega-blog-text">
                            <strong>We Bought Eggs From Every Store... What We Discovered About 'Pasture-Free,' 'Free-Range,' and 'Cage-Free' Will SHOCK You!</strong>
                            <p>Not all eggs are created equal. We decoded the confusing labels on egg...</p>
                          </div>
                        </a>
                      </div>
                    )}

                    {isFood && (
                      <div className="mega-menu-content food-grid">
                        {[
                          { label: 'Breakfast Cereals', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23f2b85e" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10"/></svg>' },
                          { label: 'Sauces And Condiments', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23d64b4b" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="4" width="6" height="16" rx="2"/></svg>' },
                          { label: 'Snacks Salty', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23e8c054" xmlns="http://www.w3.org/2000/svg"><path d="M4 4h16v16H4z"/></svg>' },
                          { label: 'Snacks Sweet', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23a6774e" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8"/></svg>' },
                          { label: 'Ice Cream And Frozen Dairy', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23e3f0e8" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L18 10H6L12 2z"/><path d="M6 10l6 12 6-12H6z" fill="%23f2e4c9"/></svg>' },
                          { label: 'Baby And Infant Food', icon: 'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" fill="%23f2d294" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="8" height="10" rx="4"/></svg>' }
                        ].map(cat => (
                          <a href="#" key={cat.label} className="mega-food-item">
                            <img src={cat.icon} alt={cat.label} className="mega-icon-img small" />
                            <strong>{cat.label}</strong>
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      <div className="site-header__actions">
        <a className="site-header__signin" href="/sign-in">
          Sign in
        </a>
        <a className="button button--primary" href={appStoreUrl} target="_blank" rel="noreferrer">
          Get Olive
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="/sign-in" onClick={() => setOpen(false)}>
              Sign in
            </a>
            <a href={appStoreUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              Get Olive
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const [activeCard, setActiveCard] = useState(4)
  const screenRef = useRef(null)
  const detailsImgRef = useRef(null)
  const detailsTopPx = 248

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveCard((current) => current + 1)
    }, 2200)

    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const screenEl = screenRef.current
    const imgEl = detailsImgRef.current
    if (!screenEl || !imgEl) return
    const imgRect = imgEl.getBoundingClientRect()
    const screenRect = screenEl.getBoundingClientRect()
    // #region agent log
    fetch('http://127.0.0.1:7326/ingest/abcb0370-f145-45be-b8e2-e8f7b90fbbdf',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'4ad5e9'},body:JSON.stringify({sessionId:'4ad5e9',runId:'post-fix',hypothesisId:'H1',location:'src/App.jsx:Hero-useEffect-layout',message:'Details image layout snapshot',data:{activeCard,screenHeight:Math.round(screenRect.height),screenTop:Math.round(screenRect.top),imageTop:Math.round(imgRect.top),imageHeight:Math.round(imgRect.height),spaceBelow:Math.round(screenRect.bottom-imgRect.bottom),spaceAbove:Math.round(imgRect.top-screenRect.top)},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  }, [activeCard])

  useEffect(() => {
    const screenEl = screenRef.current
    if (!screenEl) return
    const styles = window.getComputedStyle(screenEl)
    // #region agent log
    fetch('http://127.0.0.1:7326/ingest/abcb0370-f145-45be-b8e2-e8f7b90fbbdf',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'4ad5e9'},body:JSON.stringify({sessionId:'4ad5e9',runId:'post-fix',hypothesisId:'H3',location:'src/App.jsx:Hero-useEffect-screenStyles',message:'Hero phone screen computed styles',data:{overflow:styles.overflow,borderRadius:styles.borderRadius,height:styles.height,paddingTop:styles.paddingTop,paddingBottom:styles.paddingBottom,position:styles.position},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  }, [])

  const visibleCards = []
  for (let i = activeCard - 4; i <= activeCard + 4; i++) {
    const itemIndex = ((i % heroPhoneProducts.length) + heroPhoneProducts.length) % heroPhoneProducts.length
    visibleCards.push({
      ...heroPhoneProducts[itemIndex],
      offset: i - activeCard,
      uniqueKey: i,
    })
  }

  return (
    <section className="hero-section">
      <FadeIn className="hero-copy">
        <div className="trust-pill">
          <div className="trust-pill__avatars">
            {trustedAvatars.map((avatar, idx) => (
              <img 
                key={idx} 
                src={avatar} 
                alt="Trusted user" 
                style={{ 
                  width: 28, 
                  height: 28, 
                  borderRadius: '50%', 
                  border: '2px solid #fff', 
                  marginLeft: idx > 0 ? '-7px' : '0',
                  objectFit: 'cover'
                }} 
              />
            ))}
          </div>
          <span>
            <strong>3k+</strong> Trusted by thousands of healthy families
          </span>
        </div>

        <h1>The Safest Way to Shop for Groceries</h1>
        <p>
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your
          Family&apos;s Diet and Get Expert-Backed Food Insights
        </p>
        <div className="hero-badges">
          <div className="hero-badge">
            <strong>1M+</strong>
            <span>Products Scanned</span>
          </div>
          <div className="hero-badge">
            <strong>200K+</strong>
            <span>Active Families</span>
          </div>
          <div className="hero-badge">
            <strong>10K+</strong>
            <span>Healthy Restaurants</span>
          </div>
        </div>

        <div className="hero-copy__actions">
          <a className="button button--primary button--large" href={appStoreUrl} target="_blank" rel="noreferrer">
            <Apple size={20} fill="currentColor" />
            Download for iOS
          </a>
        </div>
      </FadeIn>

      <FadeIn className="hero-device-scene-custom" delay={0.08}>
        <div style={{ position: 'relative', width: '338px', height: '700px', margin: '0 auto' }}>
          
          <div className="hero-phone" style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
            
            {/* Embedded Carousel inside the phone to guarantee exact coordinate lock */}
            <div className="hero-device-carousel-wrapper" style={{ 
              position: 'absolute',
              top: '168px',
              left: '-400px',
              right: '-400px',
              height: '220px',
              zIndex: 55,
              pointerEvents: 'none'
            }}>
              <div className="hero-device-carousel-mask" style={{ position: 'absolute', inset: '0', overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
                <div className="hero-device-carousel-inner" style={{ position: 'absolute', inset: '0' }}>
                  {visibleCards.map((item) => {
                    const isActive = item.offset === 0;
                    return (
                      <div 
                        key={`carousel-item-${item.uniqueKey}`}
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          width: '148px',
                          height: '148px',
                          transform: `translate(calc(-50% + ${item.offset * 162}px), -50%) scale(${isActive ? 1.05 : 0.62})`,
                          opacity: isActive ? 1 : 0.4,
                          zIndex: 10 - Math.abs(item.offset),
                          borderRadius: '32px',
                          overflow: 'hidden',
                          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
                          boxShadow: isActive ? '0 12px 24px rgba(0,0,0,0.1)' : 'none'
                        }}
                      >
                        <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="hero-phone__notch" />
            <div ref={screenRef} className="hero-phone__screen" style={{ position: 'absolute', inset: '15px 12px 14px', borderRadius: '34px', background: '#f6faf7', overflow: 'hidden' }}>
              <div className="hero-phone__halo" />
              
              <AnimatePresence>
                <motion.img 
                  key={activeCard % heroPhoneProducts.length}
                  src={heroPhoneProducts[activeCard % heroPhoneProducts.length].detailsImage} 
                  alt="Details"
                  ref={detailsImgRef}
                  onLoad={(event) => {
                    const imgEl = event.currentTarget
                    const screenEl = screenRef.current
                    const screenRect = screenEl ? screenEl.getBoundingClientRect() : null
                    // #region agent log
                    fetch('http://127.0.0.1:7326/ingest/abcb0370-f145-45be-b8e2-e8f7b90fbbdf',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'4ad5e9'},body:JSON.stringify({sessionId:'4ad5e9',runId:'post-fix',hypothesisId:'H2',location:'src/App.jsx:Hero-motion-img-onLoad',message:'Details image loaded',data:{activeCard,naturalWidth:imgEl.naturalWidth,naturalHeight:imgEl.naturalHeight,renderedWidth:Math.round(imgEl.clientWidth),renderedHeight:Math.round(imgEl.clientHeight),screenHeight:screenRect?Math.round(screenRect.height):null,topPx:detailsTopPx,leftPx:6,rightPx:6,widthMode:'calc(100%-12px)',heightMode:'auto',objectFit:'contain'},timestamp:Date.now()})}).catch(()=>{});
                    // #endregion
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  style={{ 
                    position: 'absolute',
                    top: `${detailsTopPx}px`,
                    left: '6px',
                    right: '6px',
                    width: 'calc(100% - 12px)', 
                    height: 'auto', 
                    objectFit: 'contain', 
                    zIndex: 10,
                  }}
                />
              </AnimatePresence>
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section" id="features">
      <FadeIn className="section-heading">
        <h2>How the Olive Food Scanner App Works</h2>
        <img
          className="section-heading__accent"
          src={asset('/assets/images/title.png')}
          alt=""
          aria-hidden="true"
        />
      </FadeIn>

      <div className="how-grid">
        <FadeIn className="info-card">
          <h3>Scan &amp; Detect</h3>
          <div className="barcode-panel scan-stage">
            <div className="scan-stage__corner scan-stage__corner--top-left" />
            <div className="scan-stage__corner scan-stage__corner--top-right" />
            <div className="scan-stage__corner scan-stage__corner--bottom-left" />
            <div className="scan-stage__corner scan-stage__corner--bottom-right" />
            <img src={asset('/assets/images/how-to/barcode-image.png')} alt="Barcode scan" />
            <div className="scan-stage__beam" />
          </div>
          <p>
            When you open Olive simply scan the barcode to instantly detect product ingredients.
            Olive&apos;s intuitive design means busy parents can quickly see which items contain
            harmful substances, delivering peace of mind with every scan.
          </p>
        </FadeIn>

        <FadeIn className="info-card" delay={0.08}>
          <h3>Data Analysis &amp; Validation</h3>
          <div className="analysis-panel">
            <Marquee
              className="product-marquee"
              items={foodCards}
              duration="16s"
              renderItem={(item, index) => (
                <article key={`${item.title}-detail-${index}`} className="mini-product">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </article>
              )}
            />
            <div className="analysis-panel__status">
              <CheckCircle2 size={18} />
              <span>Safe to consume</span>
            </div>
          </div>
          <p>
            After scanning, our food scanner app compares product data with an extensive,
            up-to-date food database. Using expert nutritional guidelines, Olive filters out
            potentially dangerous ingredients so you never have to second guess.
          </p>
        </FadeIn>

        <FadeIn className="info-card" delay={0.16}>
          <h3>Actionable Insights &amp; Recommendations</h3>
          <div className="recipe-preview">
            <div className="recipe-preview__cards">
              <img src={asset('/assets/images/how-to/slider/product-2.png')} alt="Recipe preview" />
              <img src={asset('/assets/images/how-to/slider/straus-ice-cream.png')} alt="Recipe preview" />
              <img src={asset('/assets/images/how-to/slider/product-3.png')} alt="Recipe preview" />
            </div>
            <Marquee
              className="recipe-marquee"
              items={recipes}
              duration="18s"
              renderItem={(recipe, index) => (
                <span key={`${recipe}-${index}`} className="recipe-chip">
                  {recipe}
                </span>
              )}
            />
          </div>
          <p>
            Once analyzed, Olive provides tailored insights and healthier product suggestions.
            Olive proactively flags harmful ingredients and offers personalized recommendations,
            empowering you to make better choices for your family&apos;s health &amp; nutrition.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <>
      {/* Dark green intro header matching live site */}
      <div className="benefits-dark-intro">
        <div className="benefits-dark-intro-grid">
          <h2>Health Benefits<br/>of Using Olive</h2>
          <div>
            <p>
              Olive proactively flags harmful ingredients and offers personalized recommendations,
              empowering you to make better choices for your family&apos;s health.
            </p>
            <a className="button" href={appStoreUrl} target="_blank" rel="noreferrer">
              <Apple size={18} fill="currentColor" />
              Download for iOS
            </a>
          </div>
        </div>
      </div>

      <section className="section section--soft">
        <div className="benefit-stack">
        <FadeIn className="feature-panel">
          <div className="feature-panel__copy">
            <h3>Achieve Nutritional Clarity</h3>
            <ul className="feature-panel__list">
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Olive breaks down every ingredient into clear, actionable information.</span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>
                  Olive scores products out of 100 based on additives, seedoils, processing level,
                  and detected toxins.
                </span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>
                  Our ranking system is designed by registered holistic health experts, ensuring you and
                  your family make informed decisions and improve health outcomes.
                </span>
              </li>
            </ul>
          </div>
          <div className="score-card">
            <div className="score-card__products">
              <img src={asset('/assets/images/how-to/slider/product-2.png')} alt="Product" />
              <img src={asset('/assets/images/how-to/slider/straus-ice-cream.png')} alt="Straus Ice Cream" />
              <img src={asset('/assets/images/how-to/slider/product-3.png')} alt="Product" />
            </div>

            <div className="score-card__summary">
              <img
                src={asset('/assets/images/how-to/slider/straus-ice-cream-description.png')}
                alt="Straus Ice Cream details"
              />
              <div>
                <strong>Straus Ice Cream</strong>
                <span className="score-card__rating">Excellent</span>
              </div>
              <div className="score-card__score"><AnimatedScore value={96} />/100</div>
            </div>

            <div className="score-card__grids">
              <div>
                <header>
                  <CheckCircle2 size={18} />
                  Positives
                </header>
                <div className="pill-grid">
                  {positives.slice(0, 7).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <header className="negative">
                  <XCircle size={18} />
                  Negatives
                </header>
                <div className="pill-grid">
                  {negatives.slice(0, 6).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="feature-panel feature-panel--split" delay={0.08}>
          <div className="feature-panel__copy">
            <h3>Proactive Ingredient Filtering</h3>
            <ul className="feature-panel__list">
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Olive flags harmful additives and controversial ingredients before they become mainstream concerns.</span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Keeps you ahead of potential food safety concerns.</span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Gives busy parents the confidence to make safer food choices every time.</span>
              </li>
            </ul>
          </div>
          <div className="ticker-panel" style={{ position: 'relative', overflow: 'hidden', height: '420px', borderRadius: '24px', background: '#F9E9E9' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-50%', left: '-20%', right: '-20%', bottom: '-50%',
              transform: 'rotate(-20deg)',
              display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center'
            }}>
              <Marquee duration="25s" items={positives} renderItem={(item, index) => (
                <span key={`p1-${index}`} className="ticker-pill">
                  <CheckCircle2 size={16} fill="var(--green-deep)" color="#fff" /> {item}
                </span>
              )} />
              <Marquee duration="20s" reverse items={negatives} renderItem={(item, index) => (
                <span key={`n1-${index}`} className="ticker-pill">
                  <XCircle size={16} fill="#1a2e1a" color="#fff" /> {item}
                </span>
              )} />
              <Marquee duration="28s" items={[...positives, ...negatives]} renderItem={(item, index) => (
                <span key={`p2-${index}`} className="ticker-pill">
                  {positives.includes(item) ? <CheckCircle2 size={16} fill="var(--green-deep)" color="#fff" /> : <XCircle size={16} fill="#1a2e1a" color="#fff" />}
                  {item}
                </span>
              )} />
              <Marquee duration="22s" reverse items={[...positives, ...negatives]} renderItem={(item, index) => (
                <span key={`n2-${index}`} className="ticker-pill">
                  {positives.includes(item) ? <CheckCircle2 size={16} fill="var(--green-deep)" color="#fff" /> : <XCircle size={16} fill="#1a2e1a" color="#fff" />}
                  {item}
                </span>
              )} />
            </div>
          </div>
        </FadeIn>

        <FadeIn className="feature-panel feature-panel--family" delay={0.16}>
          <div className="feature-panel__copy">
            <h3>Real Health Outcomes for Your Family</h3>
            <ul className="feature-panel__list">
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Empowers parents to feel more in control of their family&apos;s health.</span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Delivers personalized suggestions for healthier food choices.</span>
              </li>
              <li>
                <CheckCircle2 size={20} fill="var(--green-deep)" color="#fff" className="feature-check" />
                <span>Brings clarity and confidence to every grocery trip.</span>
              </li>
            </ul>
          </div>
          <div className="family-visual">
            <img src={asset('/assets/images/benefits/family.webp')} alt="Family using Olive" />
          </div>
        </FadeIn>
      </div>
    </section>
    </>
  )
}

function TestimonialsSection() {
  return (
    <section className="section testimonials-section">
      <div className="testimonials-grid">
        <FadeIn className="testimonials-copy">
          <h2>
            Real Mothers
            <br />
            Real Results
          </h2>
          <a className="reviews-link" href={appStoreUrl} target="_blank" rel="noreferrer">
            read all 3,147+ reviews
            <ArrowRight size={18} />
          </a>
        </FadeIn>

        <FadeIn className="testimonials-stage" delay={0.1}>
          <div className="testimonials-stage__backdrop">
            <img src={asset('/assets/images/testimonials.png')} alt="Olive testimonials" />
          </div>
          <span className="testimonials-avatar-dot testimonials-avatar-dot--top">
            <img src={testimonials[0].avatar} alt="" aria-hidden="true" />
          </span>
          <span className="testimonials-avatar-dot testimonials-avatar-dot--middle">
            <img src={testimonials[1].avatar} alt="" aria-hidden="true" />
          </span>
          <span className="testimonials-avatar-dot testimonials-avatar-dot--bottom">
            <img src={testimonials[2].avatar} alt="" aria-hidden="true" />
          </span>

          <div className="testimonials-stage__cards">
            <article className="review-card review-card--top">
              <ReviewCard testimonial={testimonials[0]} />
            </article>
            <article className="review-card review-card--middle">
              <ReviewCard testimonial={testimonials[1]} />
            </article>
            <article className="review-card review-card--bottom">
              <ReviewCard testimonial={testimonials[2]} />
            </article>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// Comparison data: Olive=true always, Yuka & Bobby have partial support
const comparisonData = [
  { feature: 'Detailed Product Breakdown', olive: true, yuka: true, bobby: true },
  { feature: 'Comprehensive Water Data', olive: true, yuka: false, bobby: false },
  { feature: 'Seed Oil Free Dining Map', olive: true, yuka: false, bobby: false },
  { feature: 'Seed Oil Flagging', olive: true, yuka: false, bobby: true },
  { feature: 'Certified Lab-Testing Data', olive: true, yuka: false, bobby: false },
]

function CheckMark() {
  return (
    <span className="check-icon">
      <CheckCircle2 size={16} strokeWidth={2.5} />
    </span>
  )
}

function CrossMark() {
  return <span className="cross-icon">✕</span>
}

function ComparisonSection() {
  return (
    <section className="section comparison-section">
      <FadeIn className="section-heading">
        <h2>Olive Food Scanner App<br/>vs. The Rest</h2>
        <a className="button button--primary" href={appStoreUrl} target="_blank" rel="noreferrer">
          <Apple size={18} fill="currentColor" />
          Download for iOS
        </a>
      </FadeIn>

      <FadeIn className="comparison-table">
        <div className="comparison-table__head">
          <div />
          <div className="comparison-table__app-icon" style={{ display: 'flex', justifyContent: 'center' }}>
            <svg width="56" height="56" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="22" fill="#1b2e1b" />
              <path d="M18 16c0-2.2 1.8-4 4-4s4 1.8 4 4v12c0 2.2-1.8 4-4 4s-4-1.8-4-4V16z" fill="#b8cc5a" />
              <circle cx="20" cy="22" r="1.5" fill="#1b2e1b" />
              <circle cx="24" cy="22" r="1.5" fill="#1b2e1b" />
              <path d="M21 25c.5.5 1.5.5 2 0" stroke="#1b2e1b" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M22 12c-2-3 2-4 3-1" stroke="#b8cc5a" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div className="comparison-table__app-icon" style={{ display: 'flex', justifyContent: 'center' }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <path d="M12.9 8.2l1.6-1.6a1.5 1.5 0 0 0-2.1-2.1L10.8 6.1m3.4 3.4l1.6-1.6a1.5 1.5 0 0 0-2.1-2.1l-1.6 1.6m4.4.4l-9.9 9.9c-.8.8-2 .9-2.7.2s-.7-1.9.1-2.7l9.9-9.9c1-1 2.6-1 3.6 0s1 2.6 0 3.6z" fill="#F07C33" />
              <path d="M13.5 6.5l3-3m-1 4l3-3" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="comparison-table__app-icon" style={{ display: 'flex', justifyContent: 'center' }}>
            <svg width="56" height="56" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="21" fill="none" stroke="#fff" strokeWidth="2.5" />
              <path d="M18 12v20h5c3.3 0 6-2.7 6-6a5 5 0 0 0-3-4.6c1.8-.8 3-2.6 3-4.4 0-3.3-2.7-6-6-6h-5zM18 21h4c1.7 0 3-1.3 3-3s-1.3-3-3-3h-4v6zm0 11h5c1.7 0 3-1.3 3-3s-1.3-3-3-3h-5v6z" fill="#fff" />
              <path d="M13 18v8c0 2 1.5 3 3 3v-14c-1.5 0-3 1-3 3z" fill="#fff" />
            </svg>
          </div>
        </div>
        {comparisonData.map((row) => (
          <div key={row.feature} className="comparison-table__row">
            <span>{row.feature}</span>
            {row.olive ? <CheckMark /> : <CrossMark />}
            {row.yuka ? <CheckMark /> : <CrossMark />}
            {row.bobby ? <CheckMark /> : <CrossMark />}
          </div>
        ))}
      </FadeIn>
    </section>
  )
}

function ReviewCard({ testimonial, compact = false }) {
  return (
    <div className={`review-card__inner${compact ? ' review-card__inner--compact' : ''}`}>
      <div className="review-card__header">
        <img src={testimonial.avatar} alt={testimonial.name} />
        <div>
          <strong>{testimonial.name}</strong>
          <div className="review-stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={`${testimonial.name}-star-${index}`} size={14} fill="currentColor" />
            ))}
          </div>
        </div>
      </div>
      <p>{testimonial.quote}</p>
    </div>
  )
}

function PricingSection() {
  return (
    <section className="section section--pricing" id="pricing">
      <FadeIn className="section-heading">
        <h2>
          Healthy Choices
          <br />
          Honest Pricing
        </h2>
      </FadeIn>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <FadeIn key={plan.label} className={`pricing-card pricing-card--${plan.accent}`} delay={index * 0.08}>
            <div style={{ position: 'absolute', top: -30, right: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <img className="pricing-card__olive" src={asset('/assets/images/how-to/mascot.svg')} alt="Mascot" style={{ width: 60 }} />
            </div>
            <div className="pricing-card__header">
              <p>{plan.label}</p>
              <div className="pricing-card__price">
                <strong>${plan.price}</strong>
                {plan.compareAt ? <span className="pricing-card__compare">${plan.compareAt}</span> : null}
                <em>{plan.suffix}</em>
              </div>
            </div>
            <ul className="pricing-card__features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={18} />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              className={`button ${plan.accent === 'dark' ? 'button--light' : 'button--primary'} pricing-card__button`}
              href={signupUrl}
              target="_blank"
              rel="noreferrer"
            >
              Subscribe
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ProtectionSection() {
  const [activeProtectionSlide, setActiveProtectionSlide] = useState(0)
  const [protectionLoaded, setProtectionLoaded] = useState(() => new Set([0]))

  useEffect(() => {
    let alive = true
    // Preload all slides once to avoid blank flashes during transitions.
    protectionSlides.forEach((slide, index) => {
      const img = new Image()
      img.onload = () => {
        if (!alive) return
        setProtectionLoaded((prev) => {
          if (prev.has(index)) return prev
          const next = new Set(prev)
          next.add(index)
          return next
        })
      }
      img.src = slide.image
    })

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveProtectionSlide((current) => {
        const next = (current + 1) % protectionSlides.length
        return protectionLoaded.has(next) ? next : current
      })
    }, 1800)

    return () => window.clearInterval(id)
  }, [protectionLoaded])

  return (
    <section className="section protection-section">
      <FadeIn className="protection-gallery">
        <AnimatePresence mode="sync" initial={false}>
          <motion.article
            key={activeProtectionSlide}
            className="protection-card"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <img
              src={protectionSlides[activeProtectionSlide].image}
              alt={protectionSlides[activeProtectionSlide].title}
              loading="lazy"
            />
          </motion.article>
        </AnimatePresence>
        <div className="protection-dots" aria-hidden="true">
          {protectionSlides.map((_, index) => (
            <span key={`dot-${index}`} className={index === activeProtectionSlide ? 'is-active' : ''} />
          ))}
        </div>
      </FadeIn>

      <FadeIn className="section-heading protection-copy">
        <h2>
          Protect Your Family
          <br />
          From Hidden Toxins
        </h2>
        <a className="button button--primary" href={signupUrl} target="_blank" rel="noreferrer">
          Sign up for Olive today
        </a>
      </FadeIn>
    </section>
  )
}

function Independence() {
  return (
    <section className="section independence-section">
      <FadeIn>
        <h2 style={{ fontFamily: '"Cormorant Garamond", serif', color: '#ff9db4', fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}>
          100% Independent.
          <br />
          Always.
        </h2>
        <p>
          We <span>never monetize</span> through brand deals, affiliate links, or ads, so{' '}
          <span>you can trust</span> our <span>recommendations</span> are always aligned with our
          users.
        </p>
      </FadeIn>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq-section">
      <FadeIn className="section-heading" style={{ position: 'relative' }}>
        <h2>Frequently Asked Questions by Parents</h2>
        <a className="button button--primary" href={appStoreUrl} target="_blank" rel="noreferrer" style={{ marginTop: '24px' }}>
          <Apple size={18} fill="currentColor" />
          Download for iOS
        </a>
      </FadeIn>

      <div className="faq-list">
        {faqItems.map((item, index) => {
          const isOpen = index === openIndex

          return (
            <FadeIn key={item} delay={index * 0.03}>
              <div className={`faq-item${isOpen ? ' faq-item--open' : ''}`}>
                <button
                  type="button"
                  className="faq-item__button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{item}</span>
                  <span className="faq-plus-icon">
                    <Plus size={18} strokeWidth={3} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      className="faq-item__content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p>
                        Olive compares scanned product details against its curated food database and
                        gives parents clear, expert-backed guidance in a simple format.
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section className="section">
      <FadeIn className="cta-panel">
        <div className="cta-panel__copy">
          <h2>Keep your family safe with Olive</h2>
          <ul>
            <li>
              <CheckCircle2 size={18} />
              Effortless food scanning
            </li>
            <li>
              <CheckCircle2 size={18} />
              Peace of mind for parents
            </li>
            <li>
              <CheckCircle2 size={18} />
              Healthy product recommendations
            </li>
          </ul>
          <a className="button button--light button--large" href={appStoreUrl} target="_blank" rel="noreferrer">
            <Apple size={20} fill="currentColor" />
            Download for iOS
          </a>
        </div>
      </FadeIn>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__columns">
          <div className="site-footer__column">
            <h3>Explore More Olive Tools</h3>
            {oliveTools.map((item) => (
              <a key={item} href="#">
                {item}
              </a>
            ))}
          </div>
          <div className="site-footer__column">
            <h3>About</h3>
            {aboutLinks.map((item) => (
              <a key={item} href="#">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__newsletter">
          <div className="site-footer__brand" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <span
                aria-label="Olive"
                style={{ display: 'inline-block', width: '112px', height: '56px' }}
                dangerouslySetInnerHTML={{ __html: footerInlineLogoSvg }}
              />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: '0.95rem' }}>
              Get the latest lab testing data<br/>sent directly to your inbox.
            </p>
          </div>
          <form className="site-footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              className="site-footer__newsletter-input" 
              placeholder="Enter Email address" 
              required 
            />
            <button type="submit" className="site-footer__newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <hr className="site-footer__divider" />

      <div className="site-footer__legal">
        <div className="site-footer__legal-links">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Refund Policy</a>
          <a href="#">Medical Consent</a>
          <a href="#">Sign in</a>
        </div>
        <div>
          &copy; {new Date().getFullYear()} Olive Inc.
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="olive-page">
      <SiteHeader />
      <div className="olive-shell">
        <Hero />
        <HowItWorks />
        <Benefits />
        <TestimonialsSection />
        <ComparisonSection />
        <PricingSection />
        <ProtectionSection />
        <Independence />
        <FAQSection />
        <CtaSection />
        <SiteFooter />
      </div>
    </div>
  )
}

export default App
