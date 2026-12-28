import Code2 from "reicon-react/icons/Code2";
import CpuBolt from "reicon-react/icons/CpuBolt";
import Cloud from "reicon-react/icons/Cloud";
import MobileProgramming from "reicon-react/icons/MobileProgramming";
import Compass from "reicon-react/icons/Compass";
import Layers from "reicon-react/icons/Layers";
import Sparkles from "reicon-react/icons/Sparkles";
import Server from "reicon-react/icons/Server";
import Mobile from "reicon-react/icons/Mobile";
import Rocket from "reicon-react/icons/Rocket";
import Briefcase from "reicon-react/icons/Briefcase";
import Target from "reicon-react/icons/Target";
import Shield from "reicon-react/icons/Shield";
import ClockCircle from "reicon-react/icons/ClockCircle";
import Calendar from "reicon-react/icons/Calendar";
import ChatDots from "reicon-react/icons/ChatDots";
import CheckCircle from "reicon-react/icons/CheckCircle";
import BoltLightning from "reicon-react/icons/BoltLightning";
import HelpCircle from "reicon-react/icons/HelpCircle";
import TrendUp from "reicon-react/icons/TrendUp";
import Star from "reicon-react/icons/Star";

export {
  Code2,
  CpuBolt,
  Cloud,
  MobileProgramming,
  Compass,
  Layers,
  Sparkles,
  Server,
  Mobile,
  Rocket,
  Briefcase,
  Target,
  Shield,
  ClockCircle,
  Calendar,
  ChatDots,
  CheckCircle,
  BoltLightning,
  HelpCircle,
  TrendUp,
  Star,
};

export function ServiceReicon({
  id,
  size = 20,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  switch (id) {
    case "software-web":
      return <Code2 size={size} className={className} weight="Filled" />;
    case "automatizacion-ia":
      return <CpuBolt size={size} className={className} weight="Filled" />;
    case "cloud-apis":
      return <Cloud size={size} className={className} weight="Filled" />;
    case "apps-ux-ui":
      return (
        <MobileProgramming size={size} className={className} weight="Filled" />
      );
    case "consultoria-transformacion":
      return <Compass size={size} className={className} weight="Filled" />;
    default:
      return <Rocket size={size} className={className} weight="Filled" />;
  }
}

export function CaseReicon({
  id,
  size = 18,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  switch (id) {
    case "operacion-b2b":
      return <Layers size={size} className={className} weight="Filled" />;
    case "triaje-ia":
      return <Sparkles size={size} className={className} weight="Filled" />;
    case "ecosistema-cloud":
      return <Server size={size} className={className} weight="Filled" />;
    case "app-campo":
      return <Mobile size={size} className={className} weight="Filled" />;
    default:
      return <Briefcase size={size} className={className} weight="Filled" />;
  }
}
