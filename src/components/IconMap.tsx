import {
  Activity,
  Boxes,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  ExternalLink,
  Film,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Music,
  Phone,
  Radio,
  ScanBarcode,
  Shield,
  ShoppingBag,
  Smartphone,
  Terminal,
  TestTube,
  Wifi,
  Workflow,
  Zap,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { IconKey } from '../data';

const ICON_COMPONENTS: Record<IconKey, ComponentType<LucideProps>> = {
  Smartphone,
  Code2,
  Layers,
  Database,
  Cloud,
  Cpu,
  GitBranch,
  TestTube,
  Music,
  CreditCard,
  Radio,
  Activity,
  Wifi,
  Boxes,
  Compass,
  Shield,
  Terminal,
  Zap,
  Workflow,
  ShoppingBag,
  ScanBarcode,
  Film,
  MapPin,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
};

interface DynamicIconProps extends LucideProps {
  name: IconKey;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = ICON_COMPONENTS[name];
  return <Icon aria-hidden="true" {...props} />;
}
