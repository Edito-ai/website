// Every installer link, shared by /download and /product so a new release is
// changed in one place.

const RELEASES = "https://github.com/Edito-ai/broll-downloads";
const WINDOWS_VERSION = "1.0.12";
const MAC_VERSION = "1.0.12";
const MAC_RELEASE = `${RELEASES}/releases/download/v${MAC_VERSION}`;

export interface Installer {
  id: "windows" | "mac" | "mac-intel" | "resolve-windows" | "resolve-mac";
  /** Card heading on /download. */
  name: string;
  /** Button text. */
  label: string;
  /** Where the button points: the counting redirect. */
  href: string;
  /** The installer file itself. */
  file: string;
  version: string;
  requires: string;
  size: string;
  /** What to do if the OS warns about the installer. */
  note: string;
  /** Not offered yet: the pages show "Coming soon" instead of the button, and /dl/<id> goes to /download. */
  comingSoon?: boolean;
}

/** A button points at /dl/<id> (src/app/dl/[id]/route.ts), which counts the download and redirects to `file`. */
const tracked = (items: Omit<Installer, "href">[]): Installer[] => items.map((i) => ({ ...i, href: `/dl/${i.id}` }));

const MAC_NOTE = "Not sure which Mac you have? Open Apple menu, then About This Mac: Chip means Apple Silicon, Processor means Intel.";

export const APP_INSTALLERS: Installer[] = tracked([
  {
    id: "windows",
    name: "Broll AI for Windows",
    label: "Download for Windows",
    file: `${RELEASES}/releases/download/v${WINDOWS_VERSION}/Broll-${WINDOWS_VERSION}-win-x64.exe`,
    version: WINDOWS_VERSION,
    requires: "Windows 64-bit",
    size: "355 MB",
    note: "Windows may show a SmartScreen notice. Click More info, then Run anyway.",
  },
  {
    id: "mac",
    name: "Broll AI for Mac (Apple Silicon)",
    label: "Download for Apple Silicon",
    file: `${MAC_RELEASE}/Broll-${MAC_VERSION}-mac-arm64.dmg`,
    version: MAC_VERSION,
    requires: "Apple Silicon (M1 or later), macOS 12+",
    size: "433 MB",
    note: MAC_NOTE,
  },
  {
    id: "mac-intel",
    name: "Broll AI for Mac (Intel)",
    label: "Download for Intel Mac",
    file: `${MAC_RELEASE}/Broll-${MAC_VERSION}-mac-x64.dmg`,
    version: MAC_VERSION,
    requires: "Intel processor, macOS 12+",
    size: "446 MB",
    note: MAC_NOTE,
  },
]);

export const RESOLVE_INSTALLERS: Installer[] = tracked([
  {
    id: "resolve-windows",
    name: "Resolve plugin for Windows",
    label: "Download for Windows",
    file: `${RELEASES}/raw/main/BrollAI-Setup-0.4.0.exe`,
    version: "0.4.0",
    requires: "DaVinci Resolve Studio",
    size: "44 MB",
    note: "Windows may show a SmartScreen notice. Click More info, then Run anyway.",
  },
  {
    id: "resolve-mac",
    name: "Resolve plugin for Mac",
    label: "Download for Mac",
    file: `${RELEASES}/releases/download/0.4.0/BrollAI-0.4.0.pkg`,
    version: "0.4.0",
    requires: "DaVinci Resolve Studio",
    size: "475 MB",
    note: "If macOS blocks it, right-click the file and choose Open.",
  },
]);
