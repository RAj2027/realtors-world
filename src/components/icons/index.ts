import {
  Search,
  MapPin as Location,
  ArrowRight as Arrow,
  MessageCircle, // we'll use this for whatsapp fallback if custom isn't given
  ChevronDown as Chevron,
  Menu,
  X as Close,
  Home, // Example Logo placeholder
} from 'lucide-react';

// For WhatsApp, usually one might use a custom SVG, but we use MessageCircle as placeholder
// unless we have a specific SVG for it.
export const Icons = {
  Logo: Home,
  Search,
  Location,
  Arrow,
  WhatsApp: MessageCircle,
  Chevron,
  Menu,
  Close,
};
