import { getTranslations } from "next-intl/server";

import { getAvatarUrl, getPublicTeam } from "@/lib/dal/public-card";
import type { Locale } from "@/lib/i18n/config";

/** Teammates of a profile, shown when the team opted in. */
export async function PublicTeamSection({
  publicId,
  locale = "tr",
}: {
  publicId: string;
  locale?: Locale;
}) {
  const team = await getPublicTeam(publicId);
  if (!team) return null;

  const [t, avatars] = await Promise.all([
    getTranslations({ locale, namespace: "card.team" }),
    Promise.all(team.members.map((m) => getAvatarUrl(m.avatarPath))),
  ]);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-sm font-medium tracking-tight">{t("title")}</h2>
        <p className="text-xs text-muted-foreground">{t("subtitle", { team: team.name })}</p>
      </div>
      <ul className="flex flex-col divide-y divide-border/60 rounded-lg border border-border/60">
        {team.members.map((m, i) => (
          <li key={m.publicId}>
            <a
              href={`/p/${m.publicId}`}
              className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50"
            >
              <span className="size-10 shrink-0 overflow-hidden rounded-full bg-muted">
                {avatars[i] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- remote storage URL
                  <img src={avatars[i]!} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                  <span className="flex size-full items-center justify-center text-sm font-medium text-muted-foreground">
                    {m.fullName.trim().charAt(0).toLocaleUpperCase("tr-TR")}
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{m.fullName}</span>
                {m.title || m.department ? (
                  <span className="block truncate text-xs text-muted-foreground">
                    {[m.title, m.department].filter(Boolean).join(" · ")}
                  </span>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
