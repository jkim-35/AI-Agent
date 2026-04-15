import svgPaths from "./svg-tkv2cf51ej";

function Icon() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_167_4755)" id="Icon">
          <path d={svgPaths.p16a8b100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.916667" />
          <path d={svgPaths.p2fcb8380} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.916667" />
          <path d={svgPaths.p38a71a20} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.916667" />
        </g>
        <defs>
          <clipPath id="clip0_167_4755">
            <rect fill="white" height="11" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#0dc0d4] relative rounded-[4px] shrink-0 size-[20px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[4.5px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#00171f] text-[14px] top-0 whitespace-nowrap">{`Data Sets & Visualization`}</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[21px] relative shrink-0 w-[196.086px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container2 />
        <Heading />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
            <path d={svgPaths.p755a300} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
            <path d={svgPaths.p4618fa0} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[22px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[4px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function OutputDashboard() {
  return (
    <div className="h-[47px] relative shrink-0 w-[378px]" data-name="OutputDashboard">
      <div aria-hidden="true" className="absolute border-[#d1d9de] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-px px-[16px] relative size-full">
        <Container1 />
        <Button />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[17.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] left-[4px] not-italic text-[9px] text-[rgba(0,23,31,0.35)] top-[4.5px] tracking-[0.45px] uppercase whitespace-nowrap">Visualizations</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.34%_16.67%_8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 12.8332">
            <path d={svgPaths.p1f07c700} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.16%_37.5%_45.84%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.66667 4.66667">
            <path d={svgPaths.p22c75d80} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="flex-[264.008_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#00171f] text-[12px] top-[0.5px] whitespace-nowrap">AIS Vessel Position Map</p>
      </div>
    </div>
  );
}

function Check() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem() {
  return (
    <div className="h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text />
          <Text1 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[16.67%] left-3/4 right-1/4 top-[41.66%]" data-name="Vector">
        <div className="absolute inset-[-10%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 7">
            <path d="M0.583333 6.41667V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-1/2 right-1/2 top-[16.66%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 10.5">
            <path d="M0.583333 9.91667V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.66%] left-1/4 right-3/4 top-[58.34%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 4.66667">
            <path d="M0.583333 4.08333V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="flex-[264.008_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#00171f] text-[12px] top-[0.5px] whitespace-nowrap">Cargo Type Split</p>
      </div>
    </div>
  );
}

function Check1() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem1() {
  return (
    <div className="h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text2 />
          <Text3 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[16.67%] left-3/4 right-1/4 top-[41.66%]" data-name="Vector">
        <div className="absolute inset-[-10%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 7">
            <path d="M0.583333 6.41667V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-1/2 right-1/2 top-[16.66%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 10.5">
            <path d="M0.583333 9.91667V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.66%] left-1/4 right-3/4 top-[58.34%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 4.66667">
            <path d="M0.583333 4.08333V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[#daf5fe] content-stretch flex h-[15.5px] items-center justify-center px-[7px] py-px relative rounded-[16777200px] shrink-0 w-[34.086px]" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#24a1c0] text-[9px] text-center tracking-[0.17px] whitespace-nowrap">New</p>
    </div>
  );
}

function Text5() {
  return (
    <div className="flex-[255.914_0_0] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#00171f] text-[12px] whitespace-nowrap">Port Traffic Year-over-Year</p>
        <Text6 />
      </div>
    </div>
  );
}

function Check2() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem2() {
  return (
    <div className="h-[34px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text4 />
          <Text5 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check2 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[21.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] left-[4px] not-italic text-[9px] text-[rgba(0,23,31,0.35)] top-[8.5px] tracking-[0.45px] uppercase whitespace-nowrap">{`Data & KPIs`}</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-[41.66%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 3.5">
            <path d={svgPaths.p3f27a500} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.66%_8.33%_20.83%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 9.91702">
            <path d={svgPaths.pac5ab00} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="flex-[264.008_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#00171f] text-[12px] top-[0.5px] whitespace-nowrap">AIS Activity Summary</p>
      </div>
    </div>
  );
}

function Check3() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem3() {
  return (
    <div className="h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text7 />
          <Text8 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check3 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[33.34%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 9.33333">
            <path d="M0.583333 8.75V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-[8.33%] right-[8.33%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 7">
            <path d={svgPaths.p1ff43980} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.34%_37.5%_66.66%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.66667 4.66667">
            <path d={svgPaths.p22c75d80} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="flex-[264.008_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#00171f] text-[12px] top-[0.5px] whitespace-nowrap">Strait Breakdown by Side</p>
      </div>
    </div>
  );
}

function Check4() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem4() {
  return (
    <div className="h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text9 />
          <Text10 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check4 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.34%_12.5%_66.66%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 4.66667">
            <path d={svgPaths.pa013c80} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[20.84%_12.5%_8.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.88%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.0833">
            <path d={svgPaths.p3f514200} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[37.5%] left-[12.5%] right-[12.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-33.33%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 2.91667">
            <path d={svgPaths.p2bef4300} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="flex-[264.008_0_0] h-[16px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#00171f] text-[12px] top-[0.5px] whitespace-nowrap">All Oil Tankers</p>
      </div>
    </div>
  );
}

function Check5() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem5() {
  return (
    <div className="h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text11 />
          <Text12 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check5 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-[41.66%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 3.5">
            <path d={svgPaths.p3f27a500} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.66%_8.33%_20.83%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 9.91702">
            <path d={svgPaths.pac5ab00} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon8 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="bg-[#daf5fe] content-stretch flex h-[15.5px] items-center justify-center px-[7px] py-px relative rounded-[16777200px] shrink-0 w-[34.086px]" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#24a1c0] text-[9px] text-center tracking-[0.17px] whitespace-nowrap">New</p>
    </div>
  );
}

function Text14() {
  return (
    <div className="flex-[255.914_0_0] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#00171f] text-[12px] whitespace-nowrap">Port Traffic KPIs</p>
        <Text15 />
      </div>
    </div>
  );
}

function Check6() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem6() {
  return (
    <div className="h-[34px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text13 />
          <Text14 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check6 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="h-[14px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[33.34%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-0.58px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 9.33333">
            <path d="M0.583333 8.75V0.583333" id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-[8.33%] right-[8.33%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 7">
            <path d={svgPaths.p1ff43980} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.34%_37.5%_66.66%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.66667 4.66667">
            <path d={svgPaths.p22c75d80} id="Vector" stroke="var(--stroke-0, #00A1E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="bg-[#daf5fe] content-stretch flex h-[15.5px] items-center justify-center px-[7px] py-px relative rounded-[16777200px] shrink-0 w-[34.086px]" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#24a1c0] text-[9px] text-center tracking-[0.17px] whitespace-nowrap">New</p>
    </div>
  );
}

function Text17() {
  return (
    <div className="relative shrink-0 w-[274px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#00171f] text-[12px] whitespace-nowrap">Top Ports by Volume Change</p>
        <Text18 />
      </div>
    </div>
  );
}

function Check7() {
  return (
    <div className="absolute inset-[12.5%]" data-name="check">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d="M10 3L4.5 8.5L2 6" id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6666" />
        </g>
      </svg>
    </div>
  );
}

function PaletteItem7() {
  return (
    <div className="h-[34px] relative rounded-[6px] shrink-0 w-full" data-name="PaletteItem">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Text16 />
          <Text17 />
          <div className="bg-[#2b354f] relative rounded-[2px] shrink-0 size-[16px]" data-name="Checkbox">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <Check7 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OutputDashboard1() {
  return (
    <div className="relative shrink-0 w-[378px]" data-name="OutputDashboard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip px-[16px] relative rounded-[inherit] w-full">
        <Paragraph />
        <PaletteItem />
        <PaletteItem1 />
        <PaletteItem2 />
        <Paragraph1 />
        <PaletteItem3 />
        <PaletteItem4 />
        <PaletteItem5 />
        <PaletteItem6 />
        <PaletteItem7 />
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="bg-[#019ebe] h-[33px] relative rounded-[16777200px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-[346px]" data-name="HomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[17px] left-[calc(50%-1px)] not-italic text-[13px] text-center text-white top-[8.5px] tracking-[-0.25px] whitespace-nowrap">Apply in dashboard</p>
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center p-px relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#d1d9de] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)]" />
      <OutputDashboard />
      <OutputDashboard1 />
      <HomeScreen />
    </div>
  );
}