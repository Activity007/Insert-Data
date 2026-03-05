import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductRespone } from "@/lib/type/product";
import Image from "next/image";
import { useState } from "react";

export function CardImage({
  images,
  title,
  description,
  price,
}: ProductRespone) {
  const [imgSrc, setImgSrc] = useState(images?.[0] || "/images/fallback.png");

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="relative aspect-video w-full">
        <Image
          src={imgSrc}
          alt={title}
          fill
          className="object-cover"
          onError={() => setImgSrc("/images/fallback.png")} // fallback if image fails
        />
      </div>

      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{price}</Badge>
        </CardAction>
        <CardTitle>{title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardFooter>
        <Button className="w-full">View</Button>
      </CardFooter>
    </Card>
  );
}
