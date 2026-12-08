'use client';

import {
  Header,
  Section1,
  Section6,
  Footer,
} from "../components";

const Page: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Section1 />
      <Section6 />
      {/* <Section7 /> */}
      <Footer />
    </div>
  );
}

export default Page;
