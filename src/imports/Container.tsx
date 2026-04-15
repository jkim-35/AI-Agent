import svgPaths from "./svg-k037149ioj";
import imgButton from "figma:asset/8b957cba8a83fe01741943e30102f1fc6a7f51b3.png";

function Container1() {
  return <div className="absolute h-[15px] left-[16px] top-[76px] w-[617.5px]" data-name="Container" />;
}

function Input() {
  return (
    <div className="absolute bg-white h-[51px] left-0 opacity-80 rounded-[90px] top-0 w-[576px]" data-name="input">
      <div className="content-stretch flex items-center overflow-clip pl-[44px] pr-[56px] py-[14px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(0,23,31,0.3)] whitespace-nowrap">{`Ask anything about your E&P data...`}</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d9de] border-solid inset-0 pointer-events-none rounded-[90px] shadow-[0px_8px_8px_0px_rgba(97,151,197,0.12)]" />
    </div>
  );
}

function Send() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Send">
      <div className="absolute inset-[8.32%_8.32%_8.33%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6682 14.6682">
            <path d={svgPaths.p1fd36800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.95%_8.94%_45.47%_45.47%]" data-name="Vector">
        <div className="absolute inset-[-9.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.62667 8.626">
            <path d={svgPaths.p2db0e900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[532px] opacity-50 pt-[10px] px-[10px] rounded-[16777200px] size-[36px] top-[7.5px]" data-name="button">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16777200px]">
        <img alt="" className="absolute h-[416.67%] left-0 max-w-none top-0 w-[833.33%]" src={imgButton} />
      </div>
      <Send />
    </div>
  );
}

function Clock() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Clock">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 14.6667">
            <path d={svgPaths.p3d62dd80} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-12.5%_-25.01%_-12.5%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.00015 6.66681">
            <path d={svgPaths.pf2f9980} id="Vector" stroke="var(--stroke-0, #00171F)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[12px] pt-[6px] px-[6px] rounded-[16777200px] size-[28px] top-[11.5px]" data-name="button">
      <Clock />
    </div>
  );
}

function Form() {
  return (
    <div className="absolute h-[51px] left-[36.75px] top-[26px] w-[576px]" data-name="Form">
      <Input />
      <Button />
      <Button1 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="relative size-full" data-name="Container">
      <Container1 />
      <Form />
    </div>
  );
}