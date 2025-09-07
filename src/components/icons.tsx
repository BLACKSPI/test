import {
  Utensils,
  Car,
  ShoppingBag,
  Film,
  HeartPulse,
  Lightbulb,
  MoreHorizontal,
  LucideProps,
} from "lucide-react";

export const categoryIcons: { [key: string]: React.FC<LucideProps> } = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Entertainment: Film,
  Health: HeartPulse,
  Utilities: Lightbulb,
  Other: MoreHorizontal,
};

export const getCategoryIcon = (category: string) => {
  const Icon = categoryIcons[category] || MoreHorizontal;
  return <Icon className="h-4 w-4 text-muted-foreground" />;
};
