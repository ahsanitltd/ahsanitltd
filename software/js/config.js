const SITE_CONFIG = {
  companyName: "AHSAN IT",
  brandColor: "#198754",
  logoUrl: "https://ahsanitltd.com/images/logo/AITLtd-logo.png",
  whatsappNumber: "8801948484161",
  whatsappDisplay: "01948484161",
  secondaryPhone: "+880 1580-314701",
  email: "ahsanitLtd@gmail.com",
  address: "Old Dhaka / Nayabazar Area, Dhaka-1100, Bangladesh",
  mapShareLink: "https://maps.app.goo.gl/UfMrAN4qLJADqM6i6",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.735412894013!2d90.4048!3d23.7112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b90000000001%3A0x123456789!2sAhsan%20IT%20LTD!5e0!3m2!1sen!2sbd!4v1700000000000",
  founder: {
    name: "Ahsan Ahmed",
    roleLine1:
      "Founder & Full Stack Software Engineer, AhsanIT Enterprise Laravel Architecture.",
    roleLine2: "Fintech & Secure API Engineering",
    roleLine3: "1. Cloud Operations & DevOps",
  },
  socials: {
    facebook: "https://www.facebook.com/ahsanit.net/",
  },
};

function getWhatsAppUrl(messageText) {
  const body = encodeURIComponent(
    `[WhatsApp - ${SITE_CONFIG.companyName} (${SITE_CONFIG.whatsappDisplay})]\n${messageText}`,
  );
  return `https://api.whatsapp.com/send?phone=${SITE_CONFIG.whatsappNumber}&text=${body}`;
}
