import { Cake, Candy, Cookie, CupSoda, IceCreamCone, Sparkles } from "lucide-react";

const MAP = {
  sparkles: Sparkles,
  cake: Cake,
  iceCream: IceCreamCone,
  cookie: Cookie,
  candy: Candy,
  cup: CupSoda,
};

/** Kategoriya ikonkasi (site.js dagi `icon` nomiga qarab). */
export default function CatIcon({ name, ...rest }) {
  const Icon = MAP[name] ?? Sparkles;
  return <Icon {...rest} />;
}
