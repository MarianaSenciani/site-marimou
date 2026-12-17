import type { ComponentType, SVGProps } from 'react';
import {
  ArrowDown as DsArrowDown,
  ArrowLeft as DsArrowLeft,
  ArrowRight as DsArrowRight,
  ArrowUp as DsArrowUp,
  ArrowUpRight as DsArrowUpRight,
  BatteryFull as DsBatteryFull,
  Bell as DsBell,
  Calendar as DsCalendar,
  Check as DsCheck,
  CheckCheck as DsCheckCheck,
  ChevronDown as DsChevronDown,
  ChevronLeft as DsChevronLeft,
  ChevronRight as DsChevronRight,
  Download as DsDownload,
  Maximize2 as DsMaximize2,
  Menu as DsMenu,
  MessageCircle as DsMessageCircle,
  Mic as DsMic,
  Minimize2 as DsMinimize2,
  Moon as DsMoon,
  MoveHorizontal as DsMoveHorizontal,
  Pause as DsPause,
  Phone as DsPhone,
  Play as DsPlay,
  Plus as DsPlus,
  ProcessChart as DsProcessChart,
  ProcessSearch as DsProcessSearch,
  ProcessWireframe as DsProcessWireframe,
  Rocket as DsRocket,
  Search as DsSearch,
  Send as DsSend,
  Signal as DsSignal,
  Sun as DsSun,
  UserRound as DsUserRound,
  Video as DsVideo,
  Wifi as DsWifi,
} from '../../Design System/src/animated-icons.jsx';

export interface PortfolioIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  label?: string;
}

const INTERACTIVE_PARENT_SELECTOR = [
  'a',
  'button',
  'summary',
  '.mm-icon-trigger',
  '.roadmap-stage',
  '.curated-case',
  '.career-artifact',
  '.case-principle-pill',
  '.sc-flow li',
  '.phone-chat-header',
  '.phone-composer',
  '.android-status',
  '.lv-result-numbers',
].join(', ');

let hoverBridgeInstalled = false;

function installIconHoverBridge() {
  if (hoverBridgeInstalled || typeof document === 'undefined') return;
  hoverBridgeInstalled = true;

  const setPlaying = (target: EventTarget | null, playing: boolean) => {
    if (!(target instanceof Element)) return;
    const trigger = target.closest(INTERACTIVE_PARENT_SELECTOR);
    if (!trigger) return;
    trigger.querySelectorAll<HTMLElement>('.mm-icon-glyph').forEach((glyph) => {
      if (playing) {
        glyph.setAttribute('data-playing', 'true');
      } else {
        glyph.removeAttribute('data-playing');
      }
    });
  };

  document.addEventListener('pointerover', (event) => {
    setPlaying(event.target, true);
  }, true);

  document.addEventListener('pointerout', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest(INTERACTIVE_PARENT_SELECTOR);
    if (!trigger) return;
    const related = event.relatedTarget;
    if (related instanceof Node && trigger.contains(related)) return;
    setPlaying(target, false);
  }, true);

  document.addEventListener('focusin', (event) => {
    setPlaying(event.target, true);
  }, true);

  document.addEventListener('focusout', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest(INTERACTIVE_PARENT_SELECTOR);
    if (!trigger) return;
    const related = event.relatedTarget;
    if (related instanceof Node && trigger.contains(related)) return;
    setPlaying(target, false);
  }, true);
}

installIconHoverBridge();

function wrapDsIcon(name: string, Icon: ComponentType<PortfolioIconProps>) {
  function WrappedIcon({ size = 24, strokeWidth = 1.85, className, ...props }: PortfolioIconProps) {
    return (
      <span className={className ? `mm-icon-glyph ${className}` : 'mm-icon-glyph'} data-ds-icon={name}>
        <Icon size={size} strokeWidth={strokeWidth} {...props} />
      </span>
    );
  }
  WrappedIcon.displayName = `Ds${name}`;
  return WrappedIcon;
}

export const ArrowDown = wrapDsIcon('ArrowDown', DsArrowDown);
export const ArrowLeft = wrapDsIcon('ArrowLeft', DsArrowLeft);
export const ArrowRight = wrapDsIcon('ArrowRight', DsArrowRight);
export const ArrowUp = wrapDsIcon('ArrowUp', DsArrowUp);
export const ArrowUpRight = wrapDsIcon('ArrowUpRight', DsArrowUpRight);
export const BatteryFull = wrapDsIcon('BatteryFull', DsBatteryFull);
export const Bell = wrapDsIcon('Bell', DsBell);
export const Calendar = wrapDsIcon('Calendar', DsCalendar);
export const Check = wrapDsIcon('Check', DsCheck);
export const CheckCheck = wrapDsIcon('CheckCheck', DsCheckCheck);
export const ChevronDown = wrapDsIcon('ChevronDown', DsChevronDown);
export const ChevronLeft = wrapDsIcon('ChevronLeft', DsChevronLeft);
export const ChevronRight = wrapDsIcon('ChevronRight', DsChevronRight);
export const Download = wrapDsIcon('Download', DsDownload);
export const Maximize2 = wrapDsIcon('Maximize2', DsMaximize2);
export const Menu = wrapDsIcon('Menu', DsMenu);
export const MessageCircle = wrapDsIcon('MessageCircle', DsMessageCircle);
export const Mic = wrapDsIcon('Mic', DsMic);
export const Minimize2 = wrapDsIcon('Minimize2', DsMinimize2);
export const Moon = wrapDsIcon('Moon', DsMoon);
export const MoveHorizontal = wrapDsIcon('MoveHorizontal', DsMoveHorizontal);
export const Pause = wrapDsIcon('Pause', DsPause);
export const Phone = wrapDsIcon('Phone', DsPhone);
export const Play = wrapDsIcon('Play', DsPlay);
export const Plus = wrapDsIcon('Plus', DsPlus);
export const ProcessChart = wrapDsIcon('ProcessChart', DsProcessChart);
export const ProcessSearch = wrapDsIcon('ProcessSearch', DsProcessSearch);
export const ProcessWireframe = wrapDsIcon('ProcessWireframe', DsProcessWireframe);
export const Rocket = wrapDsIcon('Rocket', DsRocket);
export const Search = wrapDsIcon('Search', DsSearch);
export const Send = wrapDsIcon('Send', DsSend);
export const Signal = wrapDsIcon('Signal', DsSignal);
export const Sun = wrapDsIcon('Sun', DsSun);
export const UserRound = wrapDsIcon('UserRound', DsUserRound);
export const Video = wrapDsIcon('Video', DsVideo);
export const Wifi = wrapDsIcon('Wifi', DsWifi);

export function X({ size = 24, strokeWidth = 1.85, className = '', label, ...props }: PortfolioIconProps) {
  return (
    <span className="mm-icon-glyph" data-ds-icon="X">
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={`mm-bespoke-svg mm-i-x ${className}`.trim()}
        {...props}
      >
        <g className="mm-x-group">
          <path className="mm-x-line mm-x-1" pathLength={1} d="M18 6 6 18" />
          <path className="mm-x-line mm-x-2" pathLength={1} d="m6 6 12 12" />
        </g>
      </svg>
    </span>
  );
}
