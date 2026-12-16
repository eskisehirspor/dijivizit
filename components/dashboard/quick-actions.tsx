import {
  Building2,
  CreditCard,
  UsersRound,
  ChartColumn,
  Eye,
  FileText,
  Link2,
  Megaphone,
  Package,
  Palette,
  Pencil,
  Receipt,
  Share2,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type QuickAction = {
  key: string;
  title: string;
  description: string;
  icon: ReactNode;
} & ({ href: string; disabled?: false } | { href?: undefined; disabled: true });

export async function QuickActions({
  editHref,
  avatarHref,
  linksHref,
  skillsHref,
  bankHref,
  billingHref,
  documentsHref,
  analyticsHref,
  shareHref,
  contactsHref,
  cardsHref,
  teamHref,
  publicHref,
}: {
  editHref: string;
  avatarHref: string;
  linksHref: string;
  skillsHref: string;
  bankHref: string;
  billingHref: string;
  documentsHref: string;
  analyticsHref: string;
  shareHref: string;
  contactsHref: string;
  cardsHref: string;
  teamHref: string;
  publicHref: string | null;
}) {
  const t = await getTranslations("dashboard.actions");

  const actions: QuickAction[] = [
    {
      key: "contacts",
      title: t("contacts"),
      description: t("contactsDescription"),
      icon: <Users aria-hidden="true" className="size-4" />,
      href: contactsHref,
    },
    {
      key: "campaigns",
      title: t("campaigns"),
      description: t("campaignsDescription"),
      icon: <Megaphone aria-hidden="true" className="size-4" />,
      href: routes.campaigns,
    },
    {
      key: "cards",
      title: t("cards"),
      description: t("cardsDescription"),
      icon: <CreditCard aria-hidden="true" className="size-4" />,
      href: cardsHref,
    },
    {
      key: "team",
      title: t("team"),
      description: t("teamDescription"),
      icon: <UsersRound aria-hidden="true" className="size-4" />,
      href: teamHref,
    },
    {
      key: "edit",
      title: t("editProfile"),
      description: t("editProfileDescription"),
      icon: <Pencil aria-hidden="true" className="size-4" />,
      href: editHref,
    },
    {
      key: "avatar",
      title: t("manageAvatar"),
      description: t("manageAvatarDescription"),
      icon: <UserRound aria-hidden="true" className="size-4" />,
      href: avatarHref,
    },
    {
      key: "appearance",
      title: t("manageAppearance"),
      description: t("manageAppearanceDescription"),
      icon: <Palette aria-hidden="true" className="size-4" />,
      href: routes.profileAppearance,
    },
    {
      key: "products",
      title: t("manageProducts"),
      description: t("manageProductsDescription"),
      icon: <Package aria-hidden="true" className="size-4" />,
      href: routes.profileProducts,
    },
    {
      key: "links",
      title: t("manageLinks"),
      description: t("manageLinksDescription"),
      icon: <Link2 aria-hidden="true" className="size-4" />,
      href: linksHref,
    },
    {
      key: "skills",
      title: t("manageSkills"),
      description: t("manageSkillsDescription"),
      icon: <Sparkles aria-hidden="true" className="size-4" />,
      href: skillsHref,
    },
    {
      key: "bank",
      title: t("manageBank"),
      description: t("manageBankDescription"),
      icon: <Building2 aria-hidden="true" className="size-4" />,
      href: bankHref,
    },
    {
      key: "billing",
      title: t("manageBilling"),
      description: t("manageBillingDescription"),
      icon: <Receipt aria-hidden="true" className="size-4" />,
      href: billingHref,
    },
    {
      key: "documents",
      title: t("manageDocuments"),
      description: t("manageDocumentsDescription"),
      icon: <FileText aria-hidden="true" className="size-4" />,
      href: documentsHref,
    },
    {
      key: "analytics",
      title: t("analytics"),
      description: t("analyticsDescription"),
      icon: <ChartColumn aria-hidden="true" className="size-4" />,
      href: analyticsHref,
    },
    {
      key: "share",
      title: t("share"),
      description: t("shareDescription"),
      icon: <Share2 aria-hidden="true" className="size-4" />,
      href: shareHref,
    },
    publicHref
      ? {
          key: "view",
          title: t("viewPublic"),
          description: t("viewPublicDescription"),
          icon: <Eye aria-hidden="true" className="size-4" />,
          href: publicHref,
        }
      : {
          key: "view",
          title: t("viewPublic"),
          description: t("viewPublicDescription"),
          icon: <Eye aria-hidden="true" className="size-4" />,
          disabled: true,
        },
  ];

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-medium">{t("title")}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <li key={action.key}>
            {action.disabled ? (
              <div
                role="link"
                aria-disabled="true"
                title={action.key === "view" ? t("viewPublicDisabled") : undefined}
                aria-label={
                  action.key === "view"
                    ? `${action.title}. ${t("viewPublicDisabled")}`
                    : action.title
                }
                className={cn(
                  "flex h-full flex-col gap-3 rounded-lg border border-border/60 p-6",
                  "cursor-not-allowed opacity-50",
                )}
              >
                <ActionBody action={action} />
              </div>
            ) : (
              <Link
                href={action.href}
                className={cn(
                  "flex h-full flex-col gap-3 rounded-lg border border-border/60 p-6",
                  "transition-colors hover:border-border hover:bg-muted/40",
                )}
              >
                <ActionBody action={action} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ActionBody({ action }: { action: QuickAction }) {
  return (
    <>
      <span className="text-muted-foreground">{action.icon}</span>
      <span className="text-sm font-medium">{action.title}</span>
      <span className="text-xs text-pretty text-muted-foreground">{action.description}</span>
    </>
  );
}
