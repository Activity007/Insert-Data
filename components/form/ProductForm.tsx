"use client";

import { useState } from "react";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CategoryType } from "@/lib/type/category-response";
import { UploadImage } from "@/lib/data/image";
import { insertProduct } from "@/lib/data/products";
import { toast } from "react-toastify";

type Props = {
  categories: CategoryType[];
};

export default function ProductForm({ categories }: Props) {
  const formSchema = z.object({
    title: z.string().min(5, "Product title at least 5 characters long"),
    price: z.coerce.number().min(1, "Price is required"),
    description: z.string().min(10, "Description at least 10 characters"),
    category: z.string().min(1, "Please choose a category"),
    images: z
      .any()
      .refine((files) => files && files.length > 0, "Please input an image"),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      category: "",
      images: undefined,
    },
  });

  const [uploading, setUploading] = useState(false);

async function onSubmit(values: z.infer<typeof formSchema>) {
  try {
    setUploading(true);

    if (!values.images || values.images.length === 0) return;

    const imageFormData = new FormData();
    imageFormData.append("file", values.images[0]);

    const uploadedImage = await UploadImage(imageFormData);

    const productData = {
      title: values.title,
      price: values.price,
      description: values.description,
      categoryId: Number(values.category),
      images: [uploadedImage.location],
    };

    await insertProduct(productData);

    // ✅ SUCCESS MESSAGE
    toast.success("✅ Product created successfully!");

    form.reset();
  } catch (error) {
    console.error(error);

    // ❌ ERROR MESSAGE
    toast.error("❌ Failed to create product");
  } finally {
    setUploading(false);
  }
}

  function onReset() {
    form.reset();
    form.clearErrors();
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      onReset={onReset}
      className="space-y-8 pt-10"
    >
      <div className="grid grid-cols-12 gap-4">
        {/* Title */}
        <Controller
          control={form.control}
          name="title"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Product Name</FieldLabel>
              <Input placeholder="Macbook Air M4" {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Price */}
        <Controller
          control={form.control}
          name="price"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Price</FieldLabel>
              <Input type="number" placeholder="1500 USD" {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Description */}
        <Controller
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Description</FieldLabel>
              <Textarea {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Category */}
        <Controller
          control={form.control}
          name="category"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Category</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Image */}
        <Controller
          control={form.control}
          name="images"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Upload Image</FieldLabel>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => field.onChange(e.target.files)}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Buttons */}
        <div className="col-span-12 flex-col">
          <Button type="submit" className="w-full" disabled={uploading}>
            {uploading ? "Uploading..." : "Submit"}
          </Button>

          <Button
            type="reset"
            variant="outline"
            className="w-full mt-3 "
            disabled={uploading}
          >
            Reset
          </Button>
        </div>
      </div>
    </form>
  );
}
