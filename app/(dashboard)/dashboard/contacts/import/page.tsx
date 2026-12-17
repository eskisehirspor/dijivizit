import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ContactImport } from "@/components/contacts/contact-import";
import { requireUser } from "@/lib/dal/auth";
import { routes } from "@/lib/routes";

export async function generateMetadata() {
  const t = await getTranslations("contacts.import");
  return { title: t("title") };
}

export default async function ImportContactsPage() {
  await requireUser();
  const t = await getTranslations("contacts");

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{t("import.title")}</h1>
        <p className="max-w-2xl text-sm text-pretty text-muted-foreground">
          {t("import.subtitle")}
        </p>
        <p className="pt-3">
          <Link
            href={routes.contacts}
            className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
          >
            {t("back")}
          </Link>
        </p>
      </div>
      <ContactImport />
    </div>
  );
}
