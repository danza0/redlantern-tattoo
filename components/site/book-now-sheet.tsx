"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Pen, WandSparkles } from "lucide-react";
import Link from "next/link";
import { SITE } from "@/content/site";

interface BookNowSheetProps {
  children: React.ReactElement;
}

export function BookNowSheet({ children }: BookNowSheetProps) {
  return (
    <Sheet>
      <SheetTrigger render={children} />
      <SheetContent side="right" className="w-80 sm:w-96 bg-card border-border">
        <SheetHeader className="mb-8">
          <SheetTitle className="font-display text-2xl text-foreground">
            Book an Appointment
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-4">
          <BookOption
            icon={<Pen className="w-6 h-6" />}
            title="Book a Tattoo"
            description="Browse our artists and reach out via Instagram to book."
            href="/artists"
            internal
          />
          <BookOption
            icon={<WandSparkles className="w-6 h-6" />}
            title="Book a Piercing"
            description="Book online with our piercing specialist Sasha."
            href={SITE.booking.piercing}
            internal={false}
          />
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Walk-ins are always welcome during our open hours:{" "}
          <span className="text-foreground font-medium">{SITE.hours}</span>
        </p>
      </SheetContent>
    </Sheet>
  );
}

function BookOption({
  icon,
  title,
  description,
  href,
  internal,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  internal: boolean;
}) {
  const sharedClass =
    "flex items-start gap-4 rounded-lg border border-border p-5 hover:border-[#B91C1C] hover:bg-[#B91C1C]/5 transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]";

  const inner = (
    <>
      <span className="mt-0.5 text-[#B91C1C] shrink-0">{icon}</span>
      <span>
        <span className="block font-semibold text-foreground group-hover:text-[#B91C1C] transition-colors">
          {title}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          {description}
        </span>
      </span>
    </>
  );

  if (internal) {
    return (
      <Link href={href} className={sharedClass}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={sharedClass}
    >
      {inner}
    </a>
  );
}
