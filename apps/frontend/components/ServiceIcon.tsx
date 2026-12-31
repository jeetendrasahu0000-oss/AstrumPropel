import {
  FiServer,
  FiCpu,
  FiCode,
  FiSmartphone,
  FiBox,
  FiTrendingUp,
  FiBriefcase,
  FiLayers,
  FiSettings,
  FiShield,
  FiTarget,
} from 'react-icons/fi';
import { RiRobot2Line, RiBrainLine, RiSparklingLine } from 'react-icons/ri';
import { BsCpu } from 'react-icons/bs';

export function ServiceIcon({
  iconKey,
  className = 'h-6 w-6',
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case 'server':
      return <FiServer className={className} />;
    case 'robot':
      return <RiRobot2Line className={className} />;
    case 'chip':
      return <BsCpu className={className} />;
    case 'brain':
      return <RiBrainLine className={className} />;
    case 'trending':
      return <FiTrendingUp className={className} />;
    case 'cube':
      return <FiBox className={className} />;
    case 'smartphone':
      return <FiSmartphone className={className} />;
    case 'code':
      return <FiCode className={className} />;
    case 'briefcase':
      return <FiBriefcase className={className} />;
    case 'sparkles':
      return <RiSparklingLine className={className} />;
    case 'layers':
      return <FiLayers className={className} />;
    case 'settings':
      return <FiSettings className={className} />;
    case 'cpu':
      return <FiCpu className={className} />;
    case 'shield':
      return <FiShield className={className} />;
    case 'target':
      return <FiTarget className={className} />;
    default:
      return <FiCpu className={className} />;
  }
}
