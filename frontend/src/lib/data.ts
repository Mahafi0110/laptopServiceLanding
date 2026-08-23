import {
  Laptop,
  Monitor,
  Smartphone,
  BatteryCharging,
  Terminal,
  ShieldCheck,
  HardDriveDownload,
  Cpu,
  Wifi,
  Gauge,
  BadgeDollarSign,
  Zap,
  Award,
  Clock,
  Users,
  Wrench,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'laptop-repair',
    title: 'Laptop Repair',
    description: 'Expert diagnostics and fixes for all laptop brands — logic boards, keyboards, hinges, and more.',
    icon: Laptop,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    features: ['All brands', 'Logic board level', 'Same-day service'],
  },
  {
    id: 'desktop-repair',
    title: 'Desktop Repair',
    description: 'Full tower and small-form-factor desktop troubleshooting, component replacement, and tune-ups.',
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=900&q=80',
    features: ['Component swap', 'POST diagnostics', 'Thermal tuning'],
  },
  {
    id: 'screen-replacement',
    title: 'Screen Replacement',
    description: 'Cracked, flickering, or dead-pixel displays replaced with OEM-grade panels and calibrated.',
    icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=900&q=80',
    features: ['OEM panels', 'Touch digitizer', 'Color calibration'],
  },
  {
    id: 'battery',
    title: 'Battery Service',
    description: 'Swollen or dying batteries replaced with genuine cells, plus power circuit diagnostics.',
    icon: BatteryCharging,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80',
    features: ['Genuine cells', 'Power circuit test', 'Cycle health check'],
  },
  {
    id: 'os-installation',
    title: 'OS Installation',
    description: 'Clean Windows, macOS, or Linux installs with drivers, updates, and data migration included.',
    icon: Terminal,
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=900&q=80',
    features: ['Windows / macOS / Linux', 'Driver setup', 'Data migration'],
  },
  {
    id: 'virus-removal',
    title: 'Virus & Malware Removal',
    description: 'Deep-scan malware removal, rootkit elimination, and real-time protection setup.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80',
    features: ['Rootkit removal', 'Zero-day cleanup', 'Protection setup'],
  },
  {
    id: 'data-recovery',
    title: 'Data Recovery',
    description: 'Recover lost files from failed drives, corrupted partitions, and even water-damaged devices.',
    icon: HardDriveDownload,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80',
    features: ['Physical recovery', 'Partition repair', 'Encrypted drives'],
  },
  {
    id: 'hardware-upgrade',
    title: 'Hardware Upgrade',
    description: 'RAM, SSD, and GPU upgrades to breathe new life into aging machines with real benchmarks.',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80',
    features: ['SSD migration', 'RAM expansion', 'GPU install'],
  },
  {
    id: 'network-issues',
    title: 'Network Issues',
    description: 'Wi-Fi drops, slow speeds, and connectivity problems solved — routers, NICs, and drivers.',
    icon: Wifi,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    features: ['Wi-Fi optimization', 'Driver fixes', 'Router config'],
  },
];

export interface WhyUs {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const whyUs: WhyUs[] = [
  {
    id: 'experienced',
    title: 'Experienced Technicians',
    description: '15+ years of combined experience across Apple, Dell, HP, Lenovo, and custom builds.',
    icon: Wrench,
  },
  {
    id: 'transparent',
    title: 'Transparent Pricing',
    description: 'Upfront quotes before any work begins. No hidden fees, no surprise charges — ever.',
    icon: BadgeDollarSign,
  },
  {
    id: 'fast',
    title: 'Fast Diagnosis',
    description: 'Most issues diagnosed within 24 hours. Same-day turnaround on common repairs.',
    icon: Zap,
  },
  {
    id: 'quality',
    title: 'Quality Parts',
    description: 'OEM and premium-grade components only. We never cut corners on what goes in your device.',
    icon: Cpu,
  },
  {
    id: 'warranty',
    title: '90-Day Warranty',
    description: 'Every repair backed by a 90-day warranty on parts and labor, no questions asked.',
    icon: Award,
  },
  {
    id: 'track-record',
    title: '12,000+ Devices Fixed',
    description: 'A proven track record with a 98% customer satisfaction rate across all service types.',
    icon: TrendingUp,
  },
];

export interface Counter {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

export const counters: Counter[] = [
  { id: 'devices', value: 12000, suffix: '+', label: 'Devices Repaired', icon: Laptop },
  { id: 'years', value: 15, suffix: '+', label: 'Years Experience', icon: Clock },
  { id: 'satisfaction', value: 98, suffix: '%', label: 'Satisfaction Rate', icon: Award },
  { id: 'customers', value: 8500, suffix: '+', label: 'Happy Customers', icon: Users },
];

export interface Problem {
  id: string;
  title: string;
  icon: LucideIcon;
  symptom: string;
  solutionId: string;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  steps: string[];
}

export const problems: Problem[] = [
  {
    id: 'slow',
    title: 'Slow Laptop',
    icon: Gauge,
    symptom: 'Boot times over a minute, apps freezing, fan constantly spinning.',
    solutionId: 'sol-slow',
  },
  {
    id: 'wont-turn-on',
    title: "Won't Turn On",
    icon: Zap,
    symptom: 'No lights, no fan, no response when pressing the power button.',
    solutionId: 'sol-power',
  },
  {
    id: 'broken-screen',
    title: 'Broken Screen',
    icon: Monitor,
    symptom: 'Cracked glass, dead pixels, flickering, or total display blackout.',
    solutionId: 'sol-screen',
  },
  {
    id: 'overheating',
    title: 'Overheating',
    icon: Cpu,
    symptom: 'Device shuts down under load, fans at max, chassis too hot to touch.',
    solutionId: 'sol-heat',
  },
  {
    id: 'battery',
    title: 'Battery Issues',
    icon: BatteryCharging,
    symptom: "Battery drains in under an hour, won't charge past 50%, or shows swelling.",
    solutionId: 'sol-battery',
  },
  {
    id: 'virus',
    title: 'Virus / Malware',
    icon: ShieldCheck,
    symptom: 'Pop-ups, redirected searches, locked files, unknown programs running.',
    solutionId: 'sol-virus',
  },
  {
    id: 'data-loss',
    title: 'Data Loss',
    icon: HardDriveDownload,
    symptom: 'Drive not recognized, deleted files, corrupted partition, clicking sounds.',
    solutionId: 'sol-data',
  },
];

export const solutions: Solution[] = [
  {
    id: 'sol-slow',
    title: 'Performance Restoration',
    description: 'We benchmark your drive and RAM, then upgrade to an SSD and increase memory for a like-new feel.',
    steps: ['Run full hardware benchmark', 'Clone drive to SSD', 'Expand RAM to 16GB+', 'Verify 3x boot speed improvement'],
  },
  {
    id: 'sol-power',
    title: 'Power Circuit Diagnostics',
    description: 'Board-level testing of power rails, charging IC, and DC-in circuitry to isolate and repair the fault.',
    steps: ['Test DC-in jack and adapter', 'Check power rails with multimeter', 'Inspect charging IC and MOSFETs', 'Replace faulty component'],
  },
  {
    id: 'sol-screen',
    title: 'Display Panel Replacement',
    description: 'OEM-grade panel swap with digitizer calibration and color profiling for a flawless display.',
    steps: ['Source matching OEM panel', 'Remove bezel and disconnect', 'Install and seat new panel', 'Calibrate color and touch'],
  },
  {
    id: 'sol-heat',
    title: 'Thermal System Rebuild',
    description: 'Full repaste with premium thermal compound, fan service, and airflow optimization.',
    steps: ['Disassemble to heatsink', 'Clean old paste and dust', 'Apply premium thermal compound', 'Test under load for stable temps'],
  },
  {
    id: 'sol-battery',
    title: 'Battery Replacement',
    description: 'Genuine cell replacement with power management reset and cycle health verification.',
    steps: ['Diagnose battery health', 'Source genuine replacement cell', 'Install and calibrate', 'Verify charge cycles and health'],
  },
  {
    id: 'sol-virus',
    title: 'Deep Malware Removal',
    description: 'Offline scan and rootkit removal followed by real-time protection and browser hardening.',
    steps: ['Boot into isolated environment', 'Deep scan and quarantine', 'Remove rootkits and PUPs', 'Install real-time protection'],
  },
  {
    id: 'sol-data',
    title: 'Data Recovery Service',
    description: 'Cleanroom-capable recovery from failed drives, corrupted partitions, and damaged devices.',
    steps: ['Assess drive in clean environment', 'Image drive sector-by-sector', 'Reconstruct file system', 'Verify and deliver recovered data'],
  },
];

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    id: 'book',
    step: '01',
    title: 'Book',
    description: "Schedule online or call us. Tell us what's wrong — we'll confirm a drop-off slot in minutes.",
    icon: Laptop,
  },
  {
    id: 'diagnose',
    step: '02',
    title: 'Diagnose',
    description: 'Our technicians run a full diagnostic and identify the root cause with a transparent quote.',
    icon: Cpu,
  },
  {
    id: 'approve',
    step: '03',
    title: 'Approve',
    description: 'Review the quote and approve the repair. No work starts until you give the green light.',
    icon: BadgeDollarSign,
  },
  {
    id: 'repair',
    step: '04',
    title: 'Repair & Test',
    description: 'We fix it, stress-test under load, and verify everything works before you pick it up.',
    icon: ShieldCheck,
  },
];

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  device: string;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Sarah Mitchell',
    role: 'Graphic Designer',
    rating: 5,
    text: "My MacBook Pro wouldn't turn on before a major deadline. They diagnosed a blown charging IC, fixed it same-day, and I made my deadline. Lifesavers.",
    device: 'MacBook Pro 14"',
  },
  {
    id: 'r2',
    name: 'James Okonkwo',
    role: 'Small Business Owner',
    rating: 5,
    text: 'Had a ransomware attack across three office PCs. They removed the malware, recovered all files, and set up proper protection. No data lost.',
    device: '3x Office Desktops',
  },
  {
    id: 'r3',
    name: 'Priya Sharma',
    role: 'University Student',
    rating: 5,
    text: 'Cracked screen on my laptop, quoted half the price of a new one elsewhere. They replaced the panel with an OEM part for a fraction. Perfect.',
    device: 'Dell XPS 15',
  },
  {
    id: 'r4',
    name: 'Marcus Chen',
    role: 'Software Engineer',
    rating: 5,
    text: 'Upgraded my desktop with an SSD and 32GB RAM. The difference is night and day — boot in 8 seconds and zero lag. Fair price, expert work.',
    device: 'Custom Desktop',
  },
  {
    id: 'r5',
    name: 'Elena Rossi',
    role: 'Photographer',
    rating: 5,
    text: 'A corrupted SD card wiped a full wedding shoot. Their data recovery team got back every single file. I cried. Worth every penny.',
    device: 'SD Card Recovery',
  },
  {
    id: 'r6',
    name: 'David Thompson',
    role: 'Retired Teacher',
    rating: 5,
    text: 'My laptop was overheating and shutting down constantly. They repasted it, cleaned the fans, and now it runs cool and quiet. Honest and thorough.',
    device: 'Lenovo ThinkPad',
  },
];

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: 'q1',
    question: 'How long does a typical repair take?',
    answer: 'Most common repairs — screen replacements, battery swaps, SSD upgrades — are completed same-day. Complex board-level repairs and data recovery can take 2-5 business days depending on parts availability.',
  },
  {
    id: 'q2',
    question: 'Do you provide a quote before starting work?',
    answer: 'Absolutely. We run a full diagnostic first, then provide a transparent, itemized quote. No work begins until you approve it. If you decline, you only pay the diagnostic fee.',
  },
  {
    id: 'q3',
    question: 'What is covered by your warranty?',
    answer: 'Every repair is backed by a 90-day warranty covering both parts and labor. If the same issue recurs within that period, we fix it free of charge. Third-party damage is not covered.',
  },
  {
    id: 'q4',
    question: 'Can you recover data from a completely dead drive?',
    answer: 'In most cases, yes. We perform board-level and cleanroom-capable recovery for physically damaged drives. We assess the drive first and give you a recovery probability and quote before proceeding.',
  },
  {
    id: 'q5',
    question: 'Do you work on both Mac and PC?',
    answer: 'Yes. Our technicians are certified across Apple, Dell, HP, Lenovo, ASUS, Acer, and custom-built PCs. We handle hardware repairs, OS reinstalls, and data migration for both platforms.',
  },
  {
    id: 'q6',
    question: "What if my device can't be fixed?",
    answer: "If a repair isn't economically viable, we'll tell you honestly and recommend alternatives. You only pay the diagnostic fee, and we can help with data transfer to a new device or responsible recycling.",
  },
];

export const contactInfo = {
  phone: '(555) 234-7890',
  whatsapp: '15552347890',
  email: 'support@techfixpro.com',
  address: '248 Circuit Lane, Tech District, San Jose, CA 95110',
  hours: [
    { day: 'Mon – Fri', time: '9:00 AM – 7:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 5:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
};

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];
