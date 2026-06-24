import { useState, useEffect, useMemo } from "react";
import { useLanguageStore } from "@/store/language";
import type { Category } from "@/types";
import type { Locale } from "@/i18n/translations";

export interface LocalizedMenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  spicy: boolean;
  isNew: boolean;
  popular: boolean;
  allergens: string[];
  displayOrder: number;
}

const categories: Category[] = [
  {
    id: "cat-1",
    name: "Nigiri",
    slug: "nigiri",
    description: "Hand-pressed sushi with fresh fish over seasoned rice",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=close-up of premium nigiri sushi platter on black slate, fresh salmon tuna yellowtail, wasabi and ginger, dark moody lighting, professional food photography&image_size=landscape_4_3",
    displayOrder: 1,
  },
  {
    id: "cat-2",
    name: "Sashimi",
    slug: "sashimi",
    description: "Thinly sliced premium raw fish, served without rice",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant sashimi platter with thinly sliced salmon tuna and hamachi on ice, garnished with shiso leaves, dark background, fine dining food photography&image_size=landscape_4_3",
    displayOrder: 2,
  },
  {
    id: "cat-3",
    name: "Signature Rolls",
    slug: "signature-rolls",
    description: "Creative maki rolls crafted by our master chefs",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artistic sushi roll platter with colorful dragon roll rainbow roll and spicy tuna roll, drizzled sauces, black plate, dramatic lighting, professional food photography&image_size=landscape_4_3",
    displayOrder: 3,
  },
  {
    id: "cat-4",
    name: "Appetizers",
    slug: "appetizers",
    description: "Traditional Japanese starters and small plates",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese appetizers spread including edamame gyoza and tempura on ceramic dishes, warm ambient lighting, dark wood table, food photography&image_size=landscape_4_3",
    displayOrder: 4,
  },
  {
    id: "cat-5",
    name: "Drinks",
    slug: "drinks",
    description: "Sake, Japanese beer, and artisan beverages",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese sake set with ceramic tokkuri and ochoko cups on dark stone surface, warm candlelight, minimalist aesthetic, food photography&image_size=landscape_4_3",
    displayOrder: 5,
  },
  {
    id: "cat-6",
    name: "Desserts",
    slug: "desserts",
    description: "Sweet Japanese delicacies to complete your meal",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant Japanese dessert mochi plate with matcha and strawberry flavors, black ceramic dish, dark moody background, fine dining dessert photography&image_size=landscape_4_3",
    displayOrder: 6,
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ApiMenuItem = Record<string, any>;

export function useMenu() {
  const locale = useLanguageStore((s) => s.locale);
  const [rawItems, setRawItems] = useState<ApiMenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch("/api/menu")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch menu");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setRawItems(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo<LocalizedMenuItem[]>(() => {
    return rawItems.map((item) => ({
      id: item.id,
      categoryId: item.categoryId,
      name:
        typeof item.name === "object"
          ? (item.name[locale] ?? item.name.en ?? "")
          : String(item.name ?? ""),
      description:
        typeof item.description === "object"
          ? (item.description[locale] ?? item.description.en ?? "")
          : String(item.description ?? ""),
      price: Number(item.price) || 0,
      image:
        typeof item.image === "object"
          ? (item.image[locale] ?? item.image.en ?? "")
          : String(item.image ?? ""),
      spicy: Boolean(item.spicy),
      isNew: Boolean(item.isNew),
      popular: Boolean(item.popular),
      allergens: Array.isArray(item.allergens) ? item.allergens : [],
      displayOrder: Number(item.displayOrder) || 0,
    }));
  }, [rawItems, locale]);

  const featuredItems = useMemo<LocalizedMenuItem[]>(() => {
    return items.filter((item) => item.popular).slice(0, 6);
  }, [items]);

  return {
    categories,
    items,
    featuredItems,
    loading,
    error,
  };
}
