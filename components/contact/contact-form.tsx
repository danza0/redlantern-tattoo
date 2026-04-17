"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { ARTISTS } from "@/content/artists";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().optional(),
  email: z.string().email("Please enter a valid email"),
  requestType: z.enum(["appointment", "consultation", "price_quote", "other"]),
  artist: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  _honeypot: z.string().max(0, "Bot detected"),
});

type FormData = z.infer<typeof schema>;

const REQUEST_TYPES = [
  { value: "appointment", label: "Request an Appointment" },
  { value: "consultation", label: "Request a Consultation" },
  { value: "price_quote", label: "Request a Price Quote" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedArtist = searchParams.get("artist") ?? "";

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      requestType: "appointment",
      artist: preselectedArtist,
      message: "",
      _honeypot: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Update artist field if search param changes after mount
  useEffect(() => {
    if (preselectedArtist) {
      form.setValue("artist", preselectedArtist);
    }
  }, [preselectedArtist, form]);

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        form.reset();
      } else {
        const body = await res.json().catch(() => ({}));
        setServerError(body.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("Network error — please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-4 py-12 text-center"
      >
        <CheckCircle2 className="w-12 h-12 text-[#B91C1C]" />
        <h3 className="font-display text-2xl text-foreground">Message sent!</h3>
        <p className="text-muted-foreground text-sm max-w-xs">
          Thanks for getting in touch! We&apos;ll get back to you as soon as
          possible.
        </p>
        <Button
          variant="outline"
          onClick={() => setSuccess(false)}
          className="mt-4"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Honeypot — hidden from real users */}
        <div aria-hidden="true" className="hidden">
          <FormField
            control={form.control}
            name="_honeypot"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Leave this blank</FormLabel>
                <FormControl>
                  <Input {...field} tabIndex={-1} autoComplete="off" />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Name <span aria-hidden="true" className="text-[#B91C1C]">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Jane Smith"
                  autoComplete="name"
                  className="focus-visible:ring-[#B91C1C]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Phone */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="(250) 555-1234"
                    autoComplete="tel"
                    className="focus-visible:ring-[#B91C1C]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Email <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    className="focus-visible:ring-[#B91C1C]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Request type */}
        <FormField
          control={form.control}
          name="requestType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Type of Request <span aria-hidden="true" className="text-[#B91C1C]">*</span>
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="focus:ring-[#B91C1C]">
                    <SelectValue placeholder="Select a request type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {REQUEST_TYPES.map((rt) => (
                    <SelectItem key={rt.value} value={rt.value}>
                      {rt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Preferred artist (optional) */}
        <FormField
          control={form.control}
          name="artist"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preferred Artist (optional)</FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value ?? ""}
              >
                <FormControl>
                  <SelectTrigger className="focus:ring-[#B91C1C]">
                    <SelectValue placeholder="No preference" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="">No preference</SelectItem>
                  {ARTISTS.map((a) => (
                    <SelectItem key={a.slug} value={a.slug}>
                      {a.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Message */}
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Message <span aria-hidden="true" className="text-[#B91C1C]">*</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={5}
                  placeholder="Tell us about the tattoo or piercing you have in mind..."
                  className="resize-y focus-visible:ring-[#B91C1C]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {serverError && (
          <p role="alert" className="text-sm text-destructive">
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold shadow-[0_0_16px_rgba(185,28,28,0.35)] hover:shadow-[0_0_24px_rgba(185,28,28,0.5)] transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Sending…
            </>
          ) : (
            "Send Message"
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Fields marked <span className="text-[#B91C1C]">*</span> are required.
        </p>
      </form>
    </Form>
  );
}
