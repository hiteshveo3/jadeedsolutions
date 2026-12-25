import type { CSSProperties, ReactElement } from "react";
/* Site interface glyphs use Iconsax Linear. Large editorial illustrations are
   placed as images in selected content sections. */
import {
  Activity as IxActivity,
  Add as IxAdd,
  ArchiveBox as IxArchiveBox,
  ArrowDown2 as IxArrowDown2,
  ArrowLeft as IxArrowLeft,
  ArrowLeft2 as IxArrowLeft2,
  ArrowRight as IxArrowRight,
  ArrowRight2 as IxArrowRight2,
  ArrowUp2 as IxArrowUp2,
  AttachCircle as IxAttachCircle,
  Award as IxAward,
  Book1 as IxBook1,
  Box as IxBox,
  Brush as IxBrush,
  Brush2 as IxBrush2,
  Buildings as IxBuildings,
  Buildings2 as IxBuildings2,
  Call as IxCall,
  Camera as IxCamera,
  Car as IxCar,
  Category as IxCategory,
  Chart as IxChart,
  Chart2 as IxChart2,
  Clock as IxClock,
  Code as IxCode,
  Code1 as IxCode1,
  Copy as IxCopy,
  Cpu as IxCpu,
  Crown1 as IxCrown1,
  Danger as IxDanger,
  Dislike as IxDislike,
  DocumentCopy as IxDocumentCopy,
  DocumentDownload as IxDocumentDownload,
  DocumentText as IxDocumentText,
  DocumentText1 as IxDocumentText1,
  DocumentUpload as IxDocumentUpload,
  Edit2 as IxEdit2,
  Element3 as IxElement3,
  Element4 as IxElement4,
  ExportSquare as IxExportSquare,
  Eye as IxEye,
  EyeSlash as IxEyeSlash,
  Facebook as IxFacebook,
  Filter as IxFilter,
  Flag as IxFlag,
  Flash as IxFlash,
  Gallery as IxGallery,
  GalleryAdd as IxGalleryAdd,
  Global as IxGlobal,
  Google as IxGoogle,
  HambergerMenu as IxHambergerMenu,
  Headphone as IxHeadphone,
  Heart as IxHeart,
  Hierarchy as IxHierarchy,
  Home2 as IxHome2,
  InfoCircle as IxInfoCircle,
  Instagram as IxInstagram,
  Key as IxKey,
  Lamp as IxLamp,
  Layer as IxLayer,
  Like as IxLike,
  Like1 as IxLike1,
  Link2 as IxLink2,
  Link21 as IxLink21,
  Location as IxLocation,
  Lock as IxLock,
  Lock1 as IxLock1,
  Logout as IxLogout,
  MagicStar as IxMagicStar,
  Map1 as IxMap1,
  Message as IxMessage,
  MessageQuestion as IxMessageQuestion,
  MessageText as IxMessageText,
  MessageText1 as IxMessageText1,
  Minus as IxMinus,
  Mobile as IxMobile,
  MobileProgramming as IxMobileProgramming,
  MoneyRecive as IxMoneyRecive,
  Monitor as IxMonitor,
  More as IxMore,
  Musicnote as IxMusicnote,
  Notification as IxNotification,
  Maximize4 as IxMaximize4,
  Pause as IxPause,
  People as IxPeople,
  PercentageCircle as IxPercentageCircle,
  Play as IxPlay,
  Printer as IxPrinter,
  Profile as IxProfile,
  Profile2User as IxProfile2User,
  QuoteDown as IxQuoteDown,
  Radar2 as IxRadar2,
  Receipt21 as IxReceipt21,
  ReceiptMinus as IxReceiptMinus,
  ReceiptText as IxReceiptText,
  Refresh2 as IxRefresh2,
  Repeat as IxRepeat,
  Routing2 as IxRouting2,
  Ruler as IxRuler,
  Scissor as IxScissor,
  SearchNormal1 as IxSearchNormal1,
  SearchStatus as IxSearchStatus,
  Send2 as IxSend2,
  Setting2 as IxSetting2,
  Share as IxShare,
  Shield as IxShield,
  ShieldTick as IxShieldTick,
  Shop as IxShop,
  Signpost as IxSignpost,
  Sms as IxSms,
  Star1 as IxStar1,
  StatusUp as IxStatusUp,
  Tag as IxTag,
  TaskSquare as IxTaskSquare,
  TickCircle as IxTickCircle,
  Timer1 as IxTimer1,
  Trash as IxTrash,
  TrendUp as IxTrendUp,
  Truck as IxTruck,
  TruckFast as IxTruckFast,
  User as IxUser,
  Verify as IxVerify,
  Video as IxVideo,
  VideoPlay as IxVideoPlay,
  VolumeHigh as IxVolumeHigh,
  VolumeCross as IxVolumeCross,
  VolumeSlash as IxVolumeSlash,
  Wallet as IxWallet,
  Wallet2 as IxWallet2,
  Warning2 as IxWarning2,
  Whatsapp as IxWhatsapp,
  Youtube as IxYoutube,
} from "iconsax-react";

/**
 * Site icons (owner, 19 Dec 2026): content icons are the 400 Jadeed illustrations in
 * /illustrations/icons; small controls use Iconsax Linear (list below). No newly drawn SVGs.
 * The old icon names and props are kept, so every page swaps without other changes.
 */
export type Variant = "Linear" | "Outline" | "Broken" | "Bold" | "Bulk" | "TwoTone";
export type GlyphProps = {
  size?: number | string;
  color?: string;
  variant?: Variant;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  "aria-hidden"?: boolean | "true" | "false";
  focusable?: boolean | "true" | "false";
};
export type Icon = (props: GlyphProps) => ReactElement;
export type IconProps = GlyphProps;

/** Glyph name → illustration name, or { text } for a control that has no illustration. */
const MAP: Record<string, string | { text: string }> = {
  Activity: "chart-line",
  Add: { text: "+" },
  Minus: { text: "−" },
  ArrowRight: { text: "→" },
  ArrowLeft: { text: "←" },
  ArrowRight2: { text: "›" },
  ArrowLeft2: { text: "‹" },
  ArrowDown2: { text: "▾" },
  ArrowUp2: { text: "▴" },
  AttachCircle: "attachment",
  Award: "award",
  Book1: "book",
  Brush: "colour-palette",
  Brush2: "colour-palette",
  Calendar1: "calendar",
  Call: "phone",
  Car: "car-garage",
  Category: "custom-dashboard",
  Element3: "custom-dashboard",
  Element4: "page-layout",
  Chart: "chart-bar",
  Chart2: "chart-line",
  Clock: "clock",
  CloseCircle: { text: "×" },
  Code: "code-editor",
  Code1: "code-editor",
  Copy: "document-version",
  DocumentCopy: "document-version",
  Cpu: "ai-chip",
  Crown1: "award",
  Danger: "warning",
  Warning2: "warning",
  Like1: "thumbs-up",
  Dislike: "thumbs-up",
  DocumentText: "document",
  DocumentText1: "document",
  DocumentDownload: "document-download",
  DocumentUpload: "document-upload",
  Edit2: "pencil",
  ExportSquare: "export",
  Eye: "focus",
  EyeSlash: "focus",
  Facebook: "social-media",
  Flag: "milestone",
  Flash: "fast-loading",
  Gallery: "image-library",
  GalleryAdd: "image-library",
  Global: "global-reach",
  Google: "google-business-profile",
  HambergerMenu: { text: "☰" },
  Heart: "heart",
  Hierarchy: "workflow-automation",
  Home2: "front-door",
  InfoCircle: "question-mark",
  Instagram: "social-media",
  Lamp: "lightbulb",
  Layer: "design-system",
  Link2: "api-integration",
  Link21: "api-integration",
  Location: "location",
  Lock: "lock",
  Lock1: "lock",
  Logout: "front-door",
  MagicStar: "ai-chip",
  Map1: "location",
  Message: "speech-bubble",
  MessageText: "message-thread",
  MessageText1: "message-thread",
  MessageQuestion: "question-mark",
  Mobile: "smartphone",
  MobileProgramming: "responsive-design",
  MoneyRecive: "payment-received",
  Monitor: "laptop",
  More: { text: "⋯" },
  Notification: "bell",
  Maximize4: { text: "⛶" },
  Pause: { text: "❚❚" },
  Play: { text: "▶" },
  People: "teamwork",
  Profile2User: "teamwork",
  Profile: "team-member",
  User: "team-member",
  PercentageCircle: "discount-tag",
  Printer: "printer",
  QuoteDown: "testimonial",
  Radar2: "target",
  Receipt21: "invoice",
  ReceiptMinus: "refund",
  Refresh2: { text: "↻" },
  Repeat: "repeat-customer",
  Routing2: "smart-routing",
  Ruler: "wireframe",
  Scissor: "stationery",
  SearchNormal1: "magnifier",
  SearchStatus: "seo",
  Send2: "message-sent",
  Setting2: "settings",
  Share: "document-share",
  ShieldTick: "shield",
  Shop: "online-store",
  Sms: "email",
  Star1: "star",
  StatusUp: "rocket",
  TrendUp: "business-growth",
  Tag: "tag",
  TaskSquare: "task",
  TickCircle: "success-check",
  Trash: "recycling",
  Truck: "removals",
  Video: "video-camera",
  VideoPlay: "short-video",
  VolumeHigh: "megaphone",
  Wallet2: "card-payment",
  Whatsapp: "whatsapp-chat",
  Youtube: "short-video",
  ArchiveBox: "archive",
  Box: "storage",
  Buildings: "townhouse",
  Buildings2: "townhouse",
  Camera: "camera",
  Timer1: "time-management",
  Key: "key",
  Wallet: "card-payment",
  ReceiptText: "invoice",
  Filter: "filters",
  Headphone: "headphones",
  Shield: "shield",
  TruckFast: "dispatch",
  Verify: "quality-assurance",
  Musicnote: "podcast",
};

/** Illustration name behind a glyph, if any (used to show larger art in cards). */
export function glyphArt(name: string): string | undefined {
  const m = MAP[name];
  return typeof m === "string" ? m : undefined;
}

/** Every glyph is its Iconsax Linear namesake. Close is the Add cross turned 45° (a plain cross, no circle). */
const ICONSAX: Record<string, typeof IxAdd> = {
  Activity: IxActivity,
  Add: IxAdd,
  Minus: IxMinus,
  ArrowRight: IxArrowRight,
  ArrowLeft: IxArrowLeft,
  ArrowRight2: IxArrowRight2,
  ArrowLeft2: IxArrowLeft2,
  ArrowDown2: IxArrowDown2,
  ArrowUp2: IxArrowUp2,
  AttachCircle: IxAttachCircle,
  Award: IxAward,
  Book1: IxBook1,
  Brush: IxBrush,
  Brush2: IxBrush2,
  // Sameer's rule (21 Dec 2026): no calendar glyph anywhere, a clock instead. Every Calendar1 import draws the clock.
  Calendar1: IxClock,
  Call: IxCall,
  Car: IxCar,
  Category: IxCategory,
  Element3: IxElement3,
  Element4: IxElement4,
  Chart: IxChart,
  Chart2: IxChart2,
  Clock: IxClock,
  Code: IxCode,
  Code1: IxCode1,
  Copy: IxCopy,
  DocumentCopy: IxDocumentCopy,
  Cpu: IxCpu,
  Crown1: IxCrown1,
  Danger: IxDanger,
  Warning2: IxWarning2,
  Like: IxLike,
  Like1: IxLike1,
  Dislike: IxDislike,
  DocumentText: IxDocumentText,
  DocumentText1: IxDocumentText1,
  DocumentDownload: IxDocumentDownload,
  DocumentUpload: IxDocumentUpload,
  Edit2: IxEdit2,
  ExportSquare: IxExportSquare,
  Eye: IxEye,
  EyeSlash: IxEyeSlash,
  Facebook: IxFacebook,
  Flag: IxFlag,
  Flash: IxFlash,
  Gallery: IxGallery,
  GalleryAdd: IxGalleryAdd,
  Global: IxGlobal,
  Google: IxGoogle,
  HambergerMenu: IxHambergerMenu,
  Heart: IxHeart,
  Hierarchy: IxHierarchy,
  Home2: IxHome2,
  InfoCircle: IxInfoCircle,
  Instagram: IxInstagram,
  Lamp: IxLamp,
  Layer: IxLayer,
  Link2: IxLink2,
  Link21: IxLink21,
  Location: IxLocation,
  Lock: IxLock,
  Lock1: IxLock1,
  Logout: IxLogout,
  MagicStar: IxMagicStar,
  Map1: IxMap1,
  Message: IxMessage,
  MessageText: IxMessageText,
  MessageText1: IxMessageText1,
  MessageQuestion: IxMessageQuestion,
  Mobile: IxMobile,
  MobileProgramming: IxMobileProgramming,
  MoneyRecive: IxMoneyRecive,
  Monitor: IxMonitor,
  More: IxMore,
  Notification: IxNotification,
  Maximize4: IxMaximize4,
  Pause: IxPause,
  Play: IxPlay,
  People: IxPeople,
  Profile2User: IxProfile2User,
  Profile: IxProfile,
  User: IxUser,
  PercentageCircle: IxPercentageCircle,
  Printer: IxPrinter,
  QuoteDown: IxQuoteDown,
  Radar2: IxRadar2,
  Receipt21: IxReceipt21,
  ReceiptMinus: IxReceiptMinus,
  Refresh2: IxRefresh2,
  Repeat: IxRepeat,
  Routing2: IxRouting2,
  Ruler: IxRuler,
  Scissor: IxScissor,
  SearchNormal1: IxSearchNormal1,
  SearchStatus: IxSearchStatus,
  Send2: IxSend2,
  Setting2: IxSetting2,
  Share: IxShare,
  ShieldTick: IxShieldTick,
  Shop: IxShop,
  Signpost: IxSignpost,
  Sms: IxSms,
  Star1: IxStar1,
  StatusUp: IxStatusUp,
  TrendUp: IxTrendUp,
  Tag: IxTag,
  TaskSquare: IxTaskSquare,
  TickCircle: IxTickCircle,
  Trash: IxTrash,
  Truck: IxTruck,
  Video: IxVideo,
  VideoPlay: IxVideoPlay,
  VolumeHigh: IxVolumeHigh,
  VolumeCross: IxVolumeCross,
  VolumeSlash: IxVolumeSlash,
  Wallet2: IxWallet2,
  Whatsapp: IxWhatsapp,
  Youtube: IxYoutube,
  ArchiveBox: IxArchiveBox,
  Box: IxBox,
  Buildings: IxBuildings,
  Buildings2: IxBuildings2,
  Camera: IxCamera,
  Timer1: IxTimer1,
  Key: IxKey,
  Wallet: IxWallet,
  ReceiptText: IxReceiptText,
  Filter: IxFilter,
  Headphone: IxHeadphone,
  Shield: IxShield,
  TruckFast: IxTruckFast,
  Verify: IxVerify,
  Musicnote: IxMusicnote,
  CloseCircle: IxAdd,
};

function make(name: string): Icon {
  const Ix = ICONSAX[name];
  const turn = name === "CloseCircle" ? { transform: "rotate(45deg)" } : undefined;
  const Glyph = ({ size = 24, color, className, style }: GlyphProps) => (
    <Ix size={size} color={color ?? "currentColor"} variant="Linear" className={className} style={{ flexShrink: 0, ...turn, ...style }} aria-hidden="true" />
  );
  Glyph.displayName = name;
  return Glyph;
}

export const Activity = make("Activity");
export const Add = make("Add");
export const Minus = make("Minus");
export const ArrowRight = make("ArrowRight");
export const ArrowLeft = make("ArrowLeft");
export const ArrowRight2 = make("ArrowRight2");
export const ArrowLeft2 = make("ArrowLeft2");
export const ArrowDown2 = make("ArrowDown2");
export const ArrowUp2 = make("ArrowUp2");
export const AttachCircle = make("AttachCircle");
export const Award = make("Award");
export const Book1 = make("Book1");
export const Brush = make("Brush");
export const Brush2 = make("Brush2");
export const Calendar1 = make("Calendar1");
export const Call = make("Call");
export const Car = make("Car");
export const Category = make("Category");
export const Element3 = make("Element3");
export const Element4 = make("Element4");
export const Chart = make("Chart");
export const Chart2 = make("Chart2");
export const Clock = make("Clock");
export const CloseCircle = make("CloseCircle");
export const Code = make("Code");
export const Code1 = make("Code1");
export const Copy = make("Copy");
export const DocumentCopy = make("DocumentCopy");
export const Cpu = make("Cpu");
export const Crown1 = make("Crown1");
export const Danger = make("Danger");
export const Warning2 = make("Warning2");
export const Like = make("Like");
export const Like1 = make("Like1");
export const Dislike = make("Dislike");
export const DocumentText = make("DocumentText");
export const DocumentText1 = make("DocumentText1");
export const DocumentDownload = make("DocumentDownload");
export const DocumentUpload = make("DocumentUpload");
export const Edit2 = make("Edit2");
export const ExportSquare = make("ExportSquare");
export const Eye = make("Eye");
export const EyeSlash = make("EyeSlash");
export const Facebook = make("Facebook");
export const Flag = make("Flag");
export const Flash = make("Flash");
export const Gallery = make("Gallery");
export const GalleryAdd = make("GalleryAdd");
export const Global = make("Global");
export const Google = make("Google");
export const HambergerMenu = make("HambergerMenu");
export const Heart = make("Heart");
export const Hierarchy = make("Hierarchy");
export const Home2 = make("Home2");
export const InfoCircle = make("InfoCircle");
export const Instagram = make("Instagram");
export const Lamp = make("Lamp");
export const Layer = make("Layer");
export const Link2 = make("Link2");
export const Link21 = make("Link21");
export const Location = make("Location");
export const Lock = make("Lock");
export const Lock1 = make("Lock1");
export const Logout = make("Logout");
export const MagicStar = make("MagicStar");
export const Map1 = make("Map1");
export const Message = make("Message");
export const MessageText = make("MessageText");
export const MessageText1 = make("MessageText1");
export const MessageQuestion = make("MessageQuestion");
export const Mobile = make("Mobile");
export const MobileProgramming = make("MobileProgramming");
export const MoneyRecive = make("MoneyRecive");
export const Monitor = make("Monitor");
export const More = make("More");
export const Notification = make("Notification");
export const Maximize4 = make("Maximize4");
export const Pause = make("Pause");
export const Play = make("Play");
export const People = make("People");
export const Profile2User = make("Profile2User");
export const Profile = make("Profile");
export const User = make("User");
export const PercentageCircle = make("PercentageCircle");
export const Printer = make("Printer");
export const QuoteDown = make("QuoteDown");
export const Radar2 = make("Radar2");
export const Receipt21 = make("Receipt21");
export const ReceiptMinus = make("ReceiptMinus");
export const Refresh2 = make("Refresh2");
export const Repeat = make("Repeat");
export const Routing2 = make("Routing2");
export const Ruler = make("Ruler");
export const Scissor = make("Scissor");
export const SearchNormal1 = make("SearchNormal1");
export const SearchStatus = make("SearchStatus");
export const Send2 = make("Send2");
export const Setting2 = make("Setting2");
export const Share = make("Share");
export const ShieldTick = make("ShieldTick");
export const Shop = make("Shop");
export const Signpost = make("Signpost");
export const Sms = make("Sms");
export const Star1 = make("Star1");
export const StatusUp = make("StatusUp");
export const TrendUp = make("TrendUp");
export const Tag = make("Tag");
export const TaskSquare = make("TaskSquare");
export const TickCircle = make("TickCircle");
export const Trash = make("Trash");
export const Truck = make("Truck");
export const Video = make("Video");
export const VideoPlay = make("VideoPlay");
export const VolumeHigh = make("VolumeHigh");
export const VolumeCross = make("VolumeCross");
export const VolumeSlash = make("VolumeSlash");
export const Wallet2 = make("Wallet2");
export const Whatsapp = make("Whatsapp");
export const Youtube = make("Youtube");
export const ArchiveBox = make("ArchiveBox");
export const Box = make("Box");
export const Buildings = make("Buildings");
export const Buildings2 = make("Buildings2");
export const Camera = make("Camera");
export const Timer1 = make("Timer1");
export const Key = make("Key");
export const Wallet = make("Wallet");
export const ReceiptText = make("ReceiptText");
export const Filter = make("Filter");
export const Headphone = make("Headphone");
export const Shield = make("Shield");
export const TruckFast = make("TruckFast");
export const Verify = make("Verify");
export const Musicnote = make("Musicnote");
