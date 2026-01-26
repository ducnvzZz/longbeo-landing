import { FC } from "react";
import styles from "./section-6.module.scss";

export const Section6: FC = () => {
  return (
    <section className="relative w-full py-20 flex justify-center items-center bg-cover bg-center bg-fixed" 
         style={{ backgroundImage: "url('/images/section-6/bg.png')" }}>
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      <div className="container relative z-10 mx-auto px-6">
        {/* Statistics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 animate-fade-in">
          <StatCard 
            icon="/images/section-6/user.png" 
            value="8,886" 
            label="Người dùng tin tưởng" 
          />
          <StatCard 
            icon="/images/section-6/profile.png" 
            value="2" 
            label="Tổng số Profiles" 
          />
          <StatCard 
            icon="/images/section-6/project.png" 
            value="3,258,425" 
            label="Dự án đã hoàn thành" 
          />
        </div>

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Dịch vụ của <span className="text-blue-400">chúng tôi</span>
          </h2>
          <div className="w-24 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <ServiceItem
            icon="/images/section-6/1.png"
            title="Miễn phí CPANEL"
            content="Chúng tôi cung cấp MIỄN PHÍ cPanel cho tất cả người dùng trên hệ thống. Bạn chỉ cần gửi tên miền cho chúng tôi là có thể sở hữu Panel của riêng mình một cách chuyên nghiệp."
          />
          <ServiceItem
            icon="/images/section-6/2.png"
            title="Miễn phí API"
            content="Với xu hướng mới, Chúng tôi hỗ trợ MIỄN PHÍ API cho tất cả người dùng để dễ dàng tích hợp vào website của họ một cách linh hoạt và bảo mật."
          />
          <ServiceItem
            icon="/images/section-6/3.png"
            title="Giá cả cạnh tranh"
            content="Với công nghệ mới và đội ngũ lập trình viên chuyên nghiệp, chúng tôi cho ra đời những sản phẩm cực kỳ CHẤT LƯỢNG & GIÁ CẢ CẠNH TRANH nhất thị trường."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Nhanh chóng và đơn giản"
            content="Với hơn 5 năm kinh nghiệm mmo, Chúng tôi tạo ra giao diện trực quan, thao tác đơn giản, tối ưu hóa thời gian gấp 5 lần so với các nền tảng khác."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Tăng mắt Facebook"
            content="Tăng Lượng Người Xem Video Trực Tiếp Trên Facebook."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Tăng mắt Tiktok"
            content="Tăng Lượng Người Xem Video Trực Tiếp Trên Tiktok."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Tăng mắt Youtube"
            content="Tăng Lượng Người Xem Video Trực Tiếp Trên Youtube."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Tăng mắt Instagram"
            content="Tăng Lượng Người Xem Video Trực Tiếp Trên Instagram."
          />
          <ServiceItem
            icon="/images/section-6/4.png"
            title="Tăng mắt Shopee"
            content="Tăng Lượng Người Xem Video Trực Tiếp Trên Shopee."
          />
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon, value, label }: { icon: string; value: string; label: string }) => (
  <div className="group p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex items-center transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1">
    <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mr-5 transition-transform group-hover:scale-110">
      <img src={icon} alt={label} className="w-8 h-8 object-contain" />
    </div>
    <div>
      <p className="text-3xl font-black text-white leading-tight">{value}</p>
      <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{label}</p>
    </div>
  </div>
);

const ServiceItem = ({ icon, title, content }: { icon: string; title: string; content: string }) => {
  return (
    <div className="group flex flex-col md:flex-row items-center md:items-start text-center md:text-left p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-xl transition-all duration-500 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-blue-500/10">
      <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8 transition-transform duration-500 group-hover:scale-105">
        <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10">
            <img src={icon} alt={title} className="w-full h-full object-contain" />
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="text-white font-bold text-2xl mb-3 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors">
          {content}
        </p>
      </div>
    </div>
  );
};
