import svgPaths from "./svg-x31n35y8on";
import imgButton from "figma:asset/30e0cc18d76c1e8425de0a15ca4ad233d5094ac5.png";

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="col-1 font-['Inter:Regular',sans-serif] font-normal leading-[normal] ml-[1.5px] mt-[3px] not-italic relative row-1 text-[16px] text-[rgba(255,255,255,0.25)] tracking-[-0.31px] whitespace-nowrap">Ask about well performance, vessel tracking, spoofing alerts...</p>
      <div className="bg-[#5dcbec] col-1 h-[25px] ml-0 mt-0 row-1 w-[2px]" />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d="M6 1.5V4.5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.15" strokeWidth="1.5" />
          <path d="M12 1.5V4.5" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.15" strokeWidth="1.5" />
          <path d={svgPaths.p13693a10} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.15" strokeWidth="1.5" />
          <path d="M2.25 7.5H15.75" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.15" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center px-[11px] py-px relative rounded-[16777200px] shrink-0 size-[40px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none rounded-[16777200px]" />
      <Icon />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_158_437)" id="Icon">
          <path d={svgPaths.p26c16f70} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p7fc5d00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_158_437">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-30 px-[11px] relative rounded-[16777200px] shrink-0 size-[40px]" data-name="Button">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16777200px]">
        <img alt="" className="absolute h-[375%] left-0 max-w-none top-0 w-[750%]" src={imgButton} />
      </div>
      <Icon1 />
    </div>
  );
}

function Btns() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="btns">
      <Button />
      <Button1 />
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-[#1a2830] relative rounded-[16777200px] shrink-0 w-[782px]" data-name="Text Input">
      <div className="content-stretch flex items-center justify-between overflow-clip pl-[20px] pr-[10px] py-[10px] relative rounded-[inherit] w-full">
        <Group />
        <Btns />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.3)]" />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[13px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[4.59%_4.69%]" data-name="Vector">
        <div className="absolute inset-[-5.11%_-5.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9864 13.0136">
            <path d={svgPaths.p7d06200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2058" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13px]" data-name="HomeScreen">
      <Icon2 />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1a2830] content-stretch flex gap-[8px] items-center overflow-clip px-[6px] py-[5px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[120px] shrink-0" data-name="Button">
      <HomeScreen />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white tracking-[-0.25px] whitespace-nowrap">Analyze well performance in Permian Basin</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[13px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[4.59%_4.69%]" data-name="Vector">
        <div className="absolute inset-[-5.11%_-5.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9864 13.0136">
            <path d={svgPaths.p7d06200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2058" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HomeScreen1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13px]" data-name="HomeScreen">
      <Icon3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#1a2830] content-stretch flex gap-[8px] items-center overflow-clip px-[6px] py-[5px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[120px] shrink-0" data-name="Button">
      <HomeScreen1 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white tracking-[-0.25px] whitespace-nowrap">Detect AIS spoofing patterns in Strait of Hormuz</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[13px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[4.59%_4.69%]" data-name="Vector">
        <div className="absolute inset-[-5.11%_-5.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9864 13.0136">
            <path d={svgPaths.p7d06200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2058" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HomeScreen2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13px]" data-name="HomeScreen">
      <Icon4 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#1a2830] content-stretch flex gap-[8px] items-center overflow-clip px-[6px] py-[5px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[120px] shrink-0" data-name="Button">
      <HomeScreen2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white tracking-[-0.25px] whitespace-nowrap">Track vessel movements in Gulf of Mexico</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <Button2 />
        <Button3 />
        <Button4 />
      </div>
    </div>
  );
}

function TopPrompts() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start justify-center overflow-clip pl-[30px] relative shrink-0 w-[810px]" data-name="top prompts">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic opacity-40 relative shrink-0 text-[13px] text-center text-white tracking-[-0.25px] whitespace-nowrap">Top Prompts</p>
      <Frame />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#1a2830] content-stretch flex flex-col gap-[14px] items-center justify-center pb-[16px] pl-[14px] pr-[15px] pt-[12px] relative rounded-[30px] size-full" data-name="container">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.3)]" />
      <TextInput />
      <TopPrompts />
    </div>
  );
}