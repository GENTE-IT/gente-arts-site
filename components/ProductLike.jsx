"use client";

import PulseHeart from "./reactbits/PulseHeart";
import { useShop } from "./ShopProvider";
import { fullName } from "../data/products";
import { useI18n } from "./I18nProvider";

/*
 * "Me gusta" for a product. The count starts from the product's seed and the
 * user's own likes live in this browser (same store as the cart).
 */
export default function ProductLike({ product, size = 22, light = false }) {
  const { isLiked, likeCount, toggleLike } = useShop();
  const { t } = useI18n();
  return <PulseHeart
    liked={isLiked(product.id)}
    count={likeCount(product)}
    onChange={liked => toggleLike(product.id, liked)}
    size={size}
    corner={999}
    likedColor="#E94E5E"
    idleColor={light ? "#93D2BC" : "var(--muted)"}
    pillColor={light ? "#ffffff1f" : "var(--paper-2)"}
    textColor={light ? "#ffffff" : "var(--ink)"}
    label={t.like(fullName(product))}
  />;
}
