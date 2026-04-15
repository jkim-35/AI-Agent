import svgPaths from "./svg-84taokzcly";

function ThumbsUp({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[13px]"} data-name="thumbs-up">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[8.33%_10.4%_8.33%_8.33%]" data-name="Icon">
          <div className="absolute inset-[-5.05%_-5.18%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6584 11.9271">
              <path d={svgPaths.p31572a00} id="Icon" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.09375" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="flex-[1_0_0] h-[17px] min-h-px min-w-px relative" data-name="HomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[17px] left-[128px] not-italic text-[#2c294f] text-[13px] text-center top-[0.5px] tracking-[-0.25px] whitespace-nowrap">Analyze well performance in Permian Basin</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex gap-[8px] h-[33px] items-center overflow-clip px-[16px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[20px] shrink-0 w-[313.438px]" data-name="Button">
      <ThumbsUp />
      <HomeScreen />
    </div>
  );
}

function HomeScreen1() {
  return (
    <div className="flex-[1_0_0] h-[17px] min-h-px min-w-px relative" data-name="HomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[17px] left-[128.5px] not-italic text-[#2c294f] text-[13px] text-center top-[0.5px] tracking-[-0.25px] whitespace-nowrap">Track vessel movements in Gulf of Mexico</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex gap-[8px] h-[33px] items-center overflow-clip px-[16px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[20px] shrink-0 w-[313.438px]" data-name="Button">
      <div className="relative shrink-0 size-[13px]" data-name="thumbs-up">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute inset-[8.33%_10.4%_8.33%_8.33%]" data-name="Icon">
            <div className="absolute inset-[-5.05%_-5.18%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6584 11.9271">
                <path d={svgPaths.p31572a00} id="Icon" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.09375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <HomeScreen1 />
    </div>
  );
}

function HomeScreen2() {
  return (
    <div className="flex-[1_0_0] h-[17px] min-h-px min-w-px relative" data-name="HomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-r font-['Inter:Regular',sans-serif] font-normal from-[#2c294f] leading-[17px] left-[142.5px] not-italic text-[13px] text-[transparent] text-center to-[55.482%] to-[rgba(44,41,79,0)] top-[0.5px] tracking-[-0.25px] whitespace-nowrap">Detect AIS spoofing patterns in Strait of Hormuz</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-gradient-to-r content-stretch flex from-[rgba(255,255,255,0.9)] gap-[8px] h-[33px] items-center overflow-clip px-[16px] relative rounded-bl-[100px] rounded-tl-[100px] rounded-tr-[20px] shrink-0 to-[63.848%] to-[rgba(255,255,255,0)] w-[313.438px]" data-name="Button">
      <div className="relative shrink-0 size-[13px]" data-name="thumbs-up">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute inset-[8.33%_10.4%_8.33%_8.33%]" data-name="Icon">
            <div className="absolute inset-[-5.05%_-5.18%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6584 11.9271">
                <path d={svgPaths.p31572a00} id="Icon" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.09375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <HomeScreen2 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative size-full">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}