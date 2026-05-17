import { Radio, Tv, Heart, Globe2 } from "lucide-react";

const features = [
  {
    icon: <Globe2 className="h-7 w-7 text-primary" />,
    title: "Global Radio",
    description: "Access 30,000+ radio stations from every corner of the world. Music, news, sports, talk shows - all in one place.",
  },
  {
    icon: <Tv className="h-7 w-7 text-primary" />,
    title: "GDL Live TV",
    description: "Premium live streaming experience powered by Watchtvs. Crystal-clear audio and zero buffering.",
  },
  {
    icon: <Heart className="h-7 w-7 text-primary" />,
    title: "Built for Fans",
    description: "Save your favorite stations, explore the interactive radio map, and discover new channels every day.",
  },
];

const About = () => {
  return (
    <div className="flex flex-col gap-10 max-w-4xl">
      {/* Hero */}
      <div className="pt-2 pb-4">
        <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">About</p>
        <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
          GDL Live TV
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
          Your gateway to live radio and streaming from around the world. Powered by{" "}
          <span className="text-primary font-semibold">Watchtvs</span>, we bring you the best
          broadcasting experience on any device.
        </p>
      </div>

      {/* Feature cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {features.map((feature, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10 transition-all duration-300"
          >
            <div className="bg-secondary rounded-xl p-3 w-fit mb-4">
              {feature.icon}
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Brand section */}
      <div className="bg-card border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="bg-primary p-4 rounded-2xl shadow-lg shadow-primary/30 flex-shrink-0">
          <Radio className="h-10 w-10 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Powered by Watchtvs</h2>
          <p className="text-muted-foreground leading-relaxed">
            Watchtvs is dedicated to delivering the finest live streaming technology.
            GDL Live TV is our flagship radio and live channel platform, built for enthusiasts
            who demand quality, variety, and reliability in their streaming experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
