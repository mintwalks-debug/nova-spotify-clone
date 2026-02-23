import { Phone, Mail, MessageCircle } from "lucide-react";

const FloatingContact = () => {
  const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%20contacted%20you%20through%20your%20website.";

  const contacts = [
    {
      icon: MessageCircle,
      href: whatsappUrl,
      label: "WhatsApp",
      gradient: "from-[#25D366] to-[#128C7E]",
    },
    {
      icon: Phone,
      href: "tel:+917297016879",
      label: "Call",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Mail,
      href: "mailto:orbyzaseo@gmail.com",
      label: "Email",
      gradient: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {contacts.map((contact, index) => (
        <a
          key={contact.label}
          href={contact.href}
          target={contact.label === "WhatsApp" ? "_blank" : undefined}
          rel={contact.label === "WhatsApp" ? "noopener noreferrer" : undefined}
          aria-label={contact.label}
          className={`group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${contact.gradient} text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <contact.icon className="h-6 w-6" />
          <span className="absolute right-full mr-4 whitespace-nowrap rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 group-hover:mr-5">
            {contact.label}
          </span>
          <span className="absolute inset-0 animate-ping rounded-full bg-white/30 opacity-0 group-hover:opacity-100"></span>
        </a>
      ))}
    </div>
  );
};

export default FloatingContact;

