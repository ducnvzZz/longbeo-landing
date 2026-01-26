import { FC } from "react";
import clsx from "clsx";

export type Section1Props = {
  classes: {
    [key: string]: string
  }
}

export const Section1: FC<Section1Props> = ({
  classes
}) => {

  return (
    <section className={clsx(classes.container, "relative overflow-hidden flex items-center justify-center")}>
      {/* Decorative gradient blur background */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full z-0"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full z-0"></div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex flex-col gap-8 w-full lg:w-3/5 animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-semibold tracking-wider uppercase">
              <span className="relative flex h-2 w-2 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Nền tảng MMO chuyên nghiệp
            </div>
            
            <h1 className={clsx(classes.caption, "text-5xl md:text-7xl font-black leading-tight bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent")}>
              Tăng Cường Khán Giả <br />
              <span className="text-blue-500">Nâng Tầm Nội Dung</span>
            </h1>

            <p className={clsx(classes.body1, "text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed font-medium")}>
              Với hơn 5 năm kinh nghiệm mmo cùng đội ngũ chuyên gia, chúng tôi mang tới những giải pháp tối ưu nhất, giúp bạn bứt phá doanh số và tối đa năng suất.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a 
                href="https://app.dichvumat.com" 
                target="_blank" 
                className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group"
              >
                Khám phá ngay
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 transition-transform group-hover:translate-x-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a 
                href="#features" 
                className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold text-lg transition-all flex items-center justify-center"
              >
                Tìm hiểu thêm
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

