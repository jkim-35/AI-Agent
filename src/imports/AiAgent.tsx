import svgPaths from "./svg-7z6osm8pwg";
import imgButton from "figma:asset/90f9e316d17e157e80b477fb8ba047df22136ca0.png";
import imgButton1 from "figma:asset/8b957cba8a83fe01741943e30102f1fc6a7f51b3.png";
import { imgVector } from "./svg-ptkxw";

function Svg() {
  return (
    <div className="h-[34px] relative shrink-0 w-[140px]" data-name="svg">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 140 34">
        <g clipPath="url(#clip0_85_734)" id="svg">
          <path clipRule="evenodd" d={svgPaths.p16ef3900} fill="var(--fill-0, #2C294F)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p157ae950} fill="var(--fill-0, #2C294F)" id="Vector_2" />
          <path d={svgPaths.p2790ad00} fill="var(--fill-0, #2C294F)" id="Vector_3" />
          <path d={svgPaths.pd813c80} fill="var(--fill-0, #2C294F)" id="Vector_4" />
          <path d={svgPaths.p2ac60700} fill="var(--fill-0, #2C294F)" id="Vector_5" />
          <path d={svgPaths.pcbfbb00} fill="var(--fill-0, #2C294F)" id="Vector_6" />
          <path d={svgPaths.p37f5d500} fill="var(--fill-0, #2C294F)" id="Vector_7" />
          <path d={svgPaths.p2bace980} fill="var(--fill-0, #2C294F)" id="Vector_8" />
          <path d={svgPaths.p10fb6f00} fill="var(--fill-0, #2C294F)" id="Vector_9" />
          <path d={svgPaths.pbb1c300} fill="var(--fill-0, #2C294F)" id="Vector_10" />
          <path d={svgPaths.p26e92770} fill="var(--fill-0, #2C294F)" id="Vector_11" />
          <path d={svgPaths.p2eed6700} fill="var(--fill-0, #2C294F)" id="Vector_12" />
          <path d={svgPaths.p38f9d600} fill="var(--fill-0, #2C294F)" id="Vector_13" />
        </g>
        <defs>
          <clipPath id="clip0_85_734">
            <rect fill="white" height="34" width="140" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PanelLeftClose() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="PanelLeftClose">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
            <path d={svgPaths.p3b86be00} id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_62.5%_12.5%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 13.3333">
            <path d="M0.666667 0.666667V12.6667" id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%_33.33%_37.5%_54.17%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-33.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 5.33333">
            <path d={svgPaths.p3e6dcb00} id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[24px]" data-name="button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[4px] relative size-full">
        <PanelLeftClose />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex h-[84px] items-center justify-between left-0 px-[24px] top-0 w-[279px]" data-name="Container">
      <Svg />
      <Button />
    </div>
  );
}

function Plus() {
  return (
    <div className="absolute left-[41.71px] size-[18px] top-[11.5px]" data-name="Plus">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Plus">
          <path d="M3.75 9H14.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.125" />
          <path d="M9 3.75V14.25" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.125" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[41px] relative rounded-[16777200px] shrink-0 w-full" data-name="button">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16777200px]">
        <img alt="" className="absolute h-[365.85%] left-0 max-w-none top-0 w-[125.52%]" src={imgButton} />
      </div>
      <Plus />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[132.71px] not-italic text-[14px] text-center text-white top-[10px] tracking-[-0.3px] whitespace-nowrap">Create New Session</p>
    </div>
  );
}

function Search() {
  return (
    <div className="absolute left-[8px] size-[18px] top-[11.5px]" data-name="Search">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Search">
          <path d={svgPaths.p126da180} id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15.75 15.75L12.525 12.525" id="Vector_2" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[41px] relative rounded-[4px] shrink-0 w-full" data-name="button">
      <Search />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[92.5px] not-italic text-[#14113b] text-[14px] text-center top-[10px] tracking-[-0.25px] whitespace-nowrap">Search Sessions</p>
    </div>
  );
}

function FolderKanban() {
  return (
    <div className="absolute left-[8px] size-[18px] top-[11.5px]" data-name="FolderKanban">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="FolderKanban">
          <path d={svgPaths.p38e63700} id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6 7.5V10.5" id="Vector_2" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 7.5V9" id="Vector_3" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 7.5V12" id="Vector_4" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[41px] relative rounded-[4px] shrink-0 w-full" data-name="button">
      <FolderKanban />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[64.5px] not-italic text-[#14113b] text-[14px] text-center top-[10px] tracking-[-0.25px] whitespace-nowrap">Projects</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] h-[84px] items-start relative shrink-0 w-full" data-name="Container">
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[149px] items-start left-0 px-[20px] top-[84px] w-[279px]" data-name="Container">
      <Button1 />
      <Container3 />
    </div>
  );
}

function P() {
  return (
    <div className="h-[34px] relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-[8px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[8.5px] tracking-[0.6px] uppercase whitespace-nowrap">Session History</p>
    </div>
  );
}

function Droplets() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Droplets">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Droplets">
          <path d={svgPaths.p73e5940} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p3bdba80} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Span() {
  return (
    <div className="h-[20px] relative shrink-0 w-[176.406px]" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">Permian Basin Analysis</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Droplets />
      <Span />
    </div>
  );
}

function P1() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Analyzed well performance in...</p>
    </div>
  );
}

function Clock() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">Yesterday</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container7 />
        <P1 />
        <Container8 />
      </div>
    </div>
  );
}

function Anchor() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Anchor">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_28_1447)" id="Anchor">
          <path d="M7 12.8333V4.66667" id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p13d2a400} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p29bdac40} id="Vector_3" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_28_1447">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Span1() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">AIS Spoofing Report — Gulf</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Anchor />
      <Span1 />
    </div>
  );
}

function P2() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Detected 47 spoofing events in...</p>
    </div>
  );
}

function Clock1() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock1 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">Yesterday</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container10 />
        <P2 />
        <Container11 />
      </div>
    </div>
  );
}

function Droplets1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Droplets">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Droplets">
          <path d={svgPaths.p73e5940} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p3bdba80} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Span2() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">Well A-12 Production Forecast</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Droplets1 />
      <Span2 />
    </div>
  );
}

function P3() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Projected decline curves for...</p>
    </div>
  );
}

function Clock2() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock2 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">2 days ago</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container13 />
        <P3 />
        <Container14 />
      </div>
    </div>
  );
}

function Anchor1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Anchor">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_28_1447)" id="Anchor">
          <path d="M7 12.8333V4.66667" id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p13d2a400} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p29bdac40} id="Vector_3" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_28_1447">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Span3() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">Vessel Dark Activity — Strait of Hormuz</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Anchor1 />
      <Span3 />
    </div>
  );
}

function P4() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Flagged 12 vessels going dark near...</p>
    </div>
  );
}

function Clock3() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock3 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">3 days ago</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container16 />
        <P4 />
        <Container17 />
      </div>
    </div>
  );
}

function Droplets2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Droplets">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Droplets">
          <path d={svgPaths.p73e5940} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p3bdba80} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Span4() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">Reservoir Simulation Setup</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Droplets2 />
      <Span4 />
    </div>
  );
}

function P5() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Initial parameters for...</p>
    </div>
  );
}

function Clock4() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock4 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">Last week</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container19 />
        <P5 />
        <Container20 />
      </div>
    </div>
  );
}

function Anchor2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Anchor">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_28_1447)" id="Anchor">
          <path d="M7 12.8333V4.66667" id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p13d2a400} id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          <path d={svgPaths.p29bdac40} id="Vector_3" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_28_1447">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Span5() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[14px] text-[rgba(0,23,31,0.6)] top-[0.5px] tracking-[-0.15px] whitespace-nowrap">Fleet Emissions Compliance</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Anchor2 />
      <Span5 />
    </div>
  );
}

function P6() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="p">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[22px] not-italic text-[12px] text-[rgba(0,23,31,0.4)] top-[0.5px] whitespace-nowrap">Screened 38 vessels against IMO 2025...</p>
    </div>
  );
}

function Clock5() {
  return (
    <div className="absolute left-[22px] size-[10px] top-[2.5px]" data-name="Clock">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_28_1439)" id="Clock">
          <path d={svgPaths.p3cf7650} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
          <path d="M5 2.5V5L6.66667 5.83333" id="Vector_2" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1439">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <Clock5 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[38px] not-italic text-[10px] text-[rgba(0,23,31,0.3)] top-[0.5px] tracking-[0.12px] whitespace-nowrap">Last week</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[83px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[12px] px-[12px] relative size-full">
        <Container22 />
        <P6 />
        <Container23 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[518px] items-start relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Container9 />
      <Container12 />
      <Container15 />
      <Container18 />
      <Container21 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[656px] items-start left-0 overflow-clip px-[20px] top-[241px] w-[279px]" data-name="Container">
      <P />
      <Container5 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[0_0_-44.12%_0]" data-name="Group">
      <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[34px_34px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
          <path d={svgPaths.p2c011100} fill="var(--fill-0, black)" fillOpacity="0.5" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[23.53%_33.82%_44.12%_33.82%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-11.5px_-8px] mask-size-[34px_34px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
          <path d={svgPaths.p32f47d00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[63.24%_7.35%_-44.12%_7.35%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.5px_-21.5px] mask-size-[34px_34px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 27.5">
          <path d={svgPaths.p1f47cc78} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group />
    </div>
  );
}

function Svg1() {
  return (
    <div className="h-[34px] overflow-clip relative shrink-0 w-full" data-name="svg">
      <MaskGroup />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[20px] overflow-clip rounded-[16777200px] size-[34px] top-[913px]" data-name="Container">
      <Svg1 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-[#edf3f5] border-[rgba(0,0,0,0.15)] border-r border-solid h-[963px] left-0 top-0 w-[280px]" data-name="Container">
      <Container1 />
      <Container2 />
      <Container4 />
      <Container24 />
    </div>
  );
}

function MotionDiv1() {
  return <div className="absolute blur-[100px] left-[279.47px] rounded-[16777200px] size-[744.146px] top-[-198.48px]" data-name="motion.div" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 744.15 744.15\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -52.619 -52.619 0 372.07 372.07)\\'><stop stop-color=\\'rgba(114,203,230,0.7)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(82,201,197,0.55)\\' offset=\\'0.3\\'/><stop stop-color=\\'rgba(49,199,164,0.4)\\' offset=\\'0.6\\'/><stop stop-color=\\'rgba(25,100,82,0.2)\\' offset=\\'0.7\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.8\\'/></radialGradient></defs></svg>')" }} />;
}

function MotionDiv2() {
  return <div className="absolute blur-[120px] left-[390.65px] rounded-[16777200px] size-[567.432px] top-[-161.15px]" data-name="motion.div" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 567.43 567.43\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -40.124 -40.124 0 283.72 283.72)\\'><stop stop-color=\\'rgba(46,224,170,0.5)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(24,194,201,0.45)\\' offset=\\'0.3\\'/><stop stop-color=\\'rgba(2,164,232,0.4)\\' offset=\\'0.6\\'/><stop stop-color=\\'rgba(1,82,116,0.2)\\' offset=\\'0.7\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.8\\'/></radialGradient></defs></svg>')" }} />;
}

function MotionDiv3() {
  return <div className="absolute blur-[90px] left-[385.87px] rounded-[16777200px] size-[462.73px] top-[-67.5px]" data-name="motion.div" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 462.73 462.73\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -32.72 -32.72 0 231.37 231.37)\\'><stop stop-color=\\'rgba(2,168,224,0.455)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(33,196,198,0.3775)\\' offset=\\'0.3\\'/><stop stop-color=\\'rgba(64,224,172,0.3)\\' offset=\\'0.6\\'/><stop stop-color=\\'rgba(32,112,86,0.15)\\' offset=\\'0.7\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.8\\'/></radialGradient></defs></svg>')" }} />;
}

function Container26() {
  return (
    <div className="absolute h-[963px] left-0 overflow-clip top-0 w-[1299px]" data-name="Container">
      <MotionDiv1 />
      <MotionDiv2 />
      <MotionDiv3 />
    </div>
  );
}

function Svg2() {
  return (
    <div className="h-[1520.094px] overflow-clip relative shrink-0 w-full" data-name="svg">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1520.09 1520.09">
        <path d={svgPaths.p57d5ef0} fill="var(--fill-0, white)" id="Vector" />
      </svg>
    </div>
  );
}

function MotionDiv4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-110.55px] opacity-34 size-[1520.094px] top-[-1259.99px]" data-name="motion.div">
      <Svg2 />
    </div>
  );
}

function Container29() {
  return <div className="absolute left-[353px] size-[164px] top-0" data-name="Container" />;
}

function H() {
  return (
    <div className="absolute h-[42px] left-0 top-[-40px] w-[810px]" data-name="h1">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[42px] left-[404.56px] not-italic text-[#2a6070] text-[28px] text-center top-0 tracking-[-0.5px] whitespace-nowrap">What are you working on?</p>
    </div>
  );
}

function Input() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex h-[64px] items-center left-0 overflow-clip px-[64px] py-[20px] rounded-[16777200px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-0 w-[810px]" data-name="input">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(0,23,31,0.3)] tracking-[-0.31px] whitespace-nowrap">Ask about well performance, vessel tracking, spoofing alerts...</p>
    </div>
  );
}

function Send() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Send">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_85_716)" id="Send">
          <path d={svgPaths.p26c16f70} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p7fc5d00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_85_716">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[754px] opacity-20 rounded-[16777200px] size-[40px] top-[12px]" data-name="button">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16777200px]">
        <img alt="" className="absolute h-[375%] left-0 max-w-none top-0 w-[750%]" src={imgButton1} />
      </div>
      <Send />
    </div>
  );
}

function Clock6() {
  return (
    <div className="h-[18px] overflow-clip relative shrink-0 w-full" data-name="Clock">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5 16.5">
            <path d={svgPaths.p37c15d80} id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-12.5%_-25.01%_-12.5%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.50016 7.50016">
            <path d="M0.75 0.75V5.25L3.75 6.75" id="Vector" stroke="var(--stroke-0, #2C294F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[20px] pt-[8px] px-[8px] rounded-[16777200px] size-[34px] top-[15px]" data-name="button">
      <Clock6 />
    </div>
  );
}

function Div1() {
  return (
    <div className="absolute h-[64px] left-0 top-[22px] w-[810px]" data-name="div">
      <Input />
      <Button4 />
      <Button5 />
    </div>
  );
}

function MotionDiv5() {
  return (
    <div className="absolute h-[114px] left-[30px] top-[204px] w-[810px]" data-name="motion.div">
      <H />
      <Div1 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute h-[326px] left-[214.5px] top-[-26px] w-[870px]" data-name="Container">
      <Container29 />
      <MotionDiv5 />
    </div>
  );
}

function Container30() {
  return <div className="absolute h-0 left-0 top-[300px] w-[1299px]" data-name="Container" />;
}

function TrendingUp() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="TrendingUp">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="TrendingUp">
          <path d={svgPaths.p3c797180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3ac0b600} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Div2() {
  return (
    <div className="bg-[#07c881] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <TrendingUp />
      </div>
    </div>
  );
}

function H1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">Production Analysis</p>
      </div>
    </div>
  );
}

function P7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[213px]">Analyze well output, decline curves, and operational efficiency</p>
      </div>
    </div>
  );
}

function Div3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H1 />
        <P7 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div2 />
        <Div3 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute bg-white h-[159.797px] left-0 rounded-[14px] top-0 w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Layers() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Layers">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_85_722)" id="Layers">
          <path d={svgPaths.p81e2440} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pab98830} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p23e3d380} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_85_722">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Div4() {
  return (
    <div className="bg-[#07c881] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Layers />
      </div>
    </div>
  );
}

function H2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">Reservoir Engineering</p>
      </div>
    </div>
  );
}

function P8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[188px]">Simulate reservoir behavior and optimize recovery</p>
      </div>
    </div>
  );
}

function Div5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H2 />
        <P8 />
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div4 />
        <Div5 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute bg-white h-[159.797px] left-[278px] rounded-[14px] top-0 w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Hammer() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Hammer">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Hammer">
          <path d={svgPaths.p3d965300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M15 12.5L18.3333 9.16667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2d817800} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Div6() {
  return (
    <div className="bg-[#07c881] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Hammer />
      </div>
    </div>
  );
}

function H3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">{`Drilling & Completion`}</p>
      </div>
    </div>
  );
}

function P9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[197px]">Plan wells, track drilling KPIs, and optimize completions</p>
      </div>
    </div>
  );
}

function Div7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H3 />
        <P9 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div6 />
        <Div7 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute bg-white h-[159.797px] left-[556px] rounded-[14px] top-0 w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button8 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function ShieldAlert() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ShieldAlert">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ShieldAlert">
          <path d={svgPaths.p25fc4100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 6.66667V10" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 13.3333H10.0083" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Div8() {
  return (
    <div className="bg-[#00a4e8] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <ShieldAlert />
      </div>
    </div>
  );
}

function H4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">{`Spoofing & AIS Anomalies`}</p>
      </div>
    </div>
  );
}

function P10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[187px]">Detect GPS spoofing, AIS manipulation, and identity fraud</p>
      </div>
    </div>
  );
}

function Div9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H4 />
        <P10 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div8 />
        <Div9 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute bg-white h-[159.797px] left-0 rounded-[14px] top-[171.8px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button9 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function EyeOff() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="EyeOff">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_85_661)" id="EyeOff">
          <path d={svgPaths.p39cfdc00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p26c73300} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p207db640} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3a28180} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_85_661">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Div10() {
  return (
    <div className="bg-[#00a4e8] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <EyeOff />
      </div>
    </div>
  );
}

function H5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">Dark Vessel Tracking</p>
      </div>
    </div>
  );
}

function P11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[189px]">Monitor vessels going dark, flag suspicious transponder gaps</p>
      </div>
    </div>
  );
}

function Div11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H5 />
        <P11 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div10 />
        <Div11 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute bg-white h-[159.797px] left-[278px] rounded-[14px] top-[171.8px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button10 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Ship() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Ship">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_85_671)" id="Ship">
          <path d="M10 8.49083V11.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 1.66667V4.16667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2aec1c80} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p29ee2a00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p301531a0} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_85_671">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Div12() {
  return (
    <div className="bg-[#00a4e8] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Ship />
      </div>
    </div>
  );
}

function H6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">{`Fleet & Voyage Analytics`}</p>
      </div>
    </div>
  );
}

function P12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[186px]">Track vessels, port calls, route deviations, and ETA predictions</p>
      </div>
    </div>
  );
}

function Div13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H6 />
        <P12 />
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div12 />
        <Div13 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute bg-white h-[159.797px] left-[556px] rounded-[14px] top-[171.8px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button11 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function DollarSign() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="DollarSign">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="DollarSign">
          <path d="M10 1.66667V18.3333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3055a600} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Div14() {
  return (
    <div className="bg-[#07c881] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <DollarSign />
      </div>
    </div>
  );
}

function H7() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">Economic Evaluation</p>
      </div>
    </div>
  );
}

function P13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[209px]">Run cashflow models, freight rates, and investment screening</p>
      </div>
    </div>
  );
}

function Div15() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H7 />
        <P13 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div14 />
        <Div15 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute bg-white h-[159.797px] left-0 rounded-[14px] top-[343.59px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button12 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Scale() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Scale">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Scale">
          <path d={svgPaths.p90d900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2b32d000} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 17.5H14.1667" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 2.5V17.5" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bfd9980} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Div16() {
  return (
    <div className="bg-[#00a4e8] relative rounded-[10px] shrink-0 size-[40px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Scale />
      </div>
    </div>
  );
}

function H8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[224px]" data-name="h3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#14113b] text-[16px] tracking-[-0.25px]">{`Compliance & Sanctions`}</p>
      </div>
    </div>
  );
}

function P14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="p">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[16.9px] left-0 not-italic text-[#959595] text-[13px] top-[0.5px] tracking-[-0.25px] w-[208px]">Screen vessels and entities against sanctions, flag risk exposure</p>
      </div>
    </div>
  );
}

function Div17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[224px]" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <H8 />
        <P14 />
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[20px] items-start pl-[20px] py-[20px] relative size-full">
        <Div16 />
        <Div17 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute bg-white h-[159.797px] left-[278px] rounded-[14px] top-[343.59px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute h-[503.391px] left-[238.5px] top-[391px] w-[822px]" data-name="Container">
      <Container32 />
      <Container33 />
      <Container34 />
      <Container35 />
      <Container36 />
      <Container37 />
      <Container38 />
      <Container39 />
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#2c294f] h-[33px] relative rounded-[16777200px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-[110.742px]" data-name="button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[17px] left-[55.5px] not-italic text-[13px] text-center text-white top-[8.5px] tracking-[-0.25px] whitespace-nowrap">All Domains</p>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="h-[33px] relative rounded-[16777200px] shrink-0 w-[117.68px]" data-name="button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[17px] left-[59px] not-italic text-[13px] text-[rgba(0,23,31,0.5)] text-center top-[8.5px] tracking-[-0.25px] whitespace-nowrap">{`E&P Analysis`}</p>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="flex-[1_0_0] h-[33px] min-h-px min-w-px relative rounded-[16777200px]" data-name="button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[17px] left-[61px] not-italic text-[13px] text-[rgba(0,23,31,0.5)] text-center top-[8.5px] tracking-[-0.25px] whitespace-nowrap">Maritime Intel</p>
      </div>
    </div>
  );
}

function MotionDiv6() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] h-[41px] relative rounded-[16777200px] shrink-0 w-[365.484px]" data-name="motion.div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center px-[4px] relative size-full">
        <Button14 />
        <Button15 />
        <Button16 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex h-[75px] items-center justify-center left-[214.5px] top-[300px] w-[870px]" data-name="Container">
      <MotionDiv6 />
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[963px] left-0 overflow-clip top-0 w-[1299px]" data-name="Container">
      <Container28 />
      <Container30 />
      <Container31 />
      <Container40 />
    </div>
  );
}

function Div() {
  return (
    <div className="absolute bg-[#edf3f5] h-[963px] left-0 overflow-clip top-0 w-[1299px]" data-name="div">
      <Container26 />
      <MotionDiv4 />
      <Container27 />
    </div>
  );
}

function MotionDiv() {
  return (
    <div className="flex-[1_0_0] h-[963px] min-h-px min-w-px relative" data-name="motion.div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Div />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex h-[963px] items-start left-[280px] top-0 w-[1299px]" data-name="Container">
      <MotionDiv />
    </div>
  );
}

function Div18() {
  return (
    <div className="relative shrink-0" data-name="div">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[9px] relative">
        <p className="font-['Inter:Light',sans-serif] font-light leading-[16.9px] not-italic relative shrink-0 text-[#959595] text-[13px] tracking-[-0.25px] w-[213px]">Analyze decline curve for Well X-22</p>
      </div>
    </div>
  );
}

function Div19() {
  return (
    <div className="relative shrink-0" data-name="div">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[9px] relative">
        <p className="font-['Inter:Light',sans-serif] font-light leading-[16.9px] not-italic relative shrink-0 text-[#959595] text-[13px] tracking-[-0.25px] w-[213px]">Show monthly production summary for Permian Basin assets</p>
      </div>
    </div>
  );
}

function Div20() {
  return (
    <div className="relative shrink-0" data-name="div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['Inter:Light',sans-serif] font-light leading-[16.9px] not-italic relative shrink-0 text-[#959595] text-[13px] tracking-[-0.25px] w-[213px]">Compare current vs forecasted production rates</p>
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div className="h-[157.797px] relative shrink-0 w-full" data-name="button">
      <div className="content-stretch flex flex-col gap-[12px] items-start pl-[20px] py-[20px] relative size-full">
        <Div18 />
        <Div19 />
        <Div20 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute bg-white h-[166px] left-[520px] rounded-[14px] top-[534px] w-[266px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Button17 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_2px_18px_0px_rgba(61,95,102,0.18)]" />
    </div>
  );
}

export default function AiAgent() {
  return (
    <div className="bg-[#edf3f5] relative size-full" data-name="AI Agent">
      <Container />
      <Container25 />
      <Container41 />
    </div>
  );
}