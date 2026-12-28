import {
  BellRing,
  KanbanSquare,
  Mic,
  PackageCheck,
  QrCode,
  RefreshCw,
  Smartphone,
  Truck,
  UserPlus,
  Users,
} from "lucide-react";
import Link from "next/link";

import { PROMISES } from "@/lib/orders/finishes";
import { cn } from "@/lib/utils";

/** What Dijivizit does that the usual NFC card services do not, all live in the panel. */
const FEATURES = [
  {
    icon: UserPlus,
    title: "Karşılıklı tanışma",
    body: 'Kartınızı okutan kişi "Bilgilerimi bırak" ile adını ve numarasını iletir; ona da kartvizitiniz e-postayla gider.',
  },
  {
    icon: BellRing,
    title: "Takip hatırlatma",
    body: "Günü gelince sabah e-postanıza düşer; WhatsApp mesajı, kişinin adıyla hazır şablondan açılır.",
  },
  {
    icon: Mic,
    title: "AI sesli not",
    body: "Görüşmeden sonra konuşarak anlatın; not, etiket, hatırlatma ve WhatsApp mesajı hazırlanır, siz onaylarsınız.",
  },
  {
    icon: KanbanSquare,
    title: "Satış hattı",
    body: "Tanıştığınız her kişi bir aşamada: yeni, görüşme, teklif, kazanıldı. Kanban ya da liste, beklenen tutarla.",
  },
  {
    icon: QrCode,
    title: "Fuar ve kampanya takibi",
    body: "Her stand, broşür ve reklama ayrı QR. Hangisinin kişi ve satış getirdiğini rakamla görün.",
  },
  {
    icon: Users,
    title: "Kart şirkette kalır",
    body: "Ekip panelinden kartları dağıtın; çalışan ayrılınca kartı yenisine atayın, fiziksel kart aynı kalır.",
  },
] as const;

export const PROMISE_ITEMS = [
  { icon: Truck, label: `${PROMISES.delivery}nde teslim` },
  { icon: RefreshCw, label: "Okunmazsa ücretsiz değişim" },
  { icon: PackageCheck, label: "Kargo ücretsiz" },
  { icon: Smartphone, label: "Uygulama gerekmez" },
] as const;

/** One row of the delivery and replacement promises. */
export function PromiseStrip({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-4 text-sm font-medium sm:flex sm:flex-wrap sm:gap-x-8",
        className,
      )}
    >
      {PROMISE_ITEMS.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2.5">
          <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export function WhyDijivizit({
  className,
  headingLevel = "h2",
}: {
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <section className={cn("flex flex-col gap-8 sm:gap-12", className)}>
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">Neden Dijivizit</p>
        <Heading className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          Kartvizitten fazlası, sadece Dijivizit&apos;te.
        </Heading>
        <p className="hidden text-lg leading-relaxed text-pretty text-muted-foreground sm:block">
          Kart herkesin elinde var. Kartı verdikten sonra olanlar bizde farklı.
        </p>
      </div>
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className={cn(
              "gap-4 bg-background p-5 sm:flex sm:flex-col sm:gap-3 sm:p-8",
              i < 3 ? "flex" : "hidden",
            )}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white sm:size-10">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1 sm:gap-3">
              <h3 className="text-base font-semibold tracking-tight sm:text-lg">{title}</h3>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                {body}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href="/ozellikler"
        className="-mt-3 w-fit text-sm font-medium underline underline-offset-4 sm:hidden"
      >
        Tüm özellikler, gerçek ekranlarla
      </Link>
      <PromiseStrip className="border-t border-border/60 pt-8" />
    </section>
  );
}
