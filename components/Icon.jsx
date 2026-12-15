// Rounded line icons (2px stroke) by name, so page content can stay plain data.
import {
  ArrowRight, ArrowUpRight, Award, BadgeCheck, Banknote, Bell, BookOpen, Bot, Briefcase, Building2, CalendarClock, CalendarDays,
  Check, ChevronDown, ChevronRight, CircleAlert, CircleCheck, ClipboardCheck, Clock, Code2, Compass, Copy, Cpu, Earth, ExternalLink,
  Eye, Factory, FileCheck, FileText, Fingerprint, FolderLock, Gauge, Globe, GraduationCap, Handshake, HeartHandshake, HeartPulse,
  History, Hotel, Info, KeyRound, Landmark, Languages, Laptop, Layers, LayoutDashboard, Library, Lightbulb, LineChart, Link2, Lock,
  Mail, MapPin, Megaphone, MessagesSquare, Microscope, MonitorSmartphone, Network, Newspaper, Orbit, Palette, PenLine, Phone,
  Presentation, Puzzle, Receipt, Rocket, Route, Scale, School, Search, Send, Server, Settings2, Share2, ShieldCheck, ShoppingBag,
  SlidersHorizontal, Smartphone, Sparkles, Store, Target, TrendingUp, Truck, UserCheck, UserCog, UserPlus, UserRound, Users, Video,
  Wallet, Workflow, Zap,
} from 'lucide-react'

const ICONS = {
  ArrowRight, ArrowUpRight, Award, BadgeCheck, Banknote, Bell, BookOpen, Bot, Briefcase, Building2, CalendarClock, CalendarDays,
  Check, ChevronDown, ChevronRight, CircleAlert, CircleCheck, ClipboardCheck, Clock, Code2, Compass, Copy, Cpu, Earth, ExternalLink,
  Eye, Factory, FileCheck, FileText, Fingerprint, FolderLock, Gauge, Globe, GraduationCap, Handshake, HeartHandshake, HeartPulse,
  History, Hotel, Info, KeyRound, Landmark, Languages, Laptop, Layers, LayoutDashboard, Library, Lightbulb, LineChart, Link2, Lock,
  Mail, MapPin, Megaphone, MessagesSquare, Microscope, MonitorSmartphone, Network, Newspaper, Orbit, Palette, PenLine, Phone,
  Presentation, Puzzle, Receipt, Rocket, Route, Scale, School, Search, Send, Server, Settings2, Share2, ShieldCheck, ShoppingBag,
  SlidersHorizontal, Smartphone, Sparkles, Store, Target, TrendingUp, Truck, UserCheck, UserCog, UserPlus, UserRound, Users, Video,
  Wallet, Workflow, Zap,
}

export default function Icon({ name, size = 22, className, strokeWidth = 2, ...rest }) {
  const C = ICONS[name] || BadgeCheck
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" {...rest} />
}
