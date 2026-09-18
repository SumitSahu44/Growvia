import React from 'react';

const PartnerBadges = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white border-y border-gray-100 flex items-center justify-center">
      <div className="container mx-auto px-6 flex flex-row items-center justify-center gap-12 md:gap-28">
        <img
          src="/images/google-partner-logo-png_seeklogo-338099.png"
          alt="Google Partner"
          className="h-24 md:h-36 object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
        />
        <img
          src="/images/meta-business-partner-logo-png_seeklogo-466474.png"
          alt="Meta Business Partner"
          className="h-24 md:h-36 object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
        />
      </div>
    </section>
  );
};

export default PartnerBadges;
