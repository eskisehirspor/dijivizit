// Row aliases for the tables the application touches.
//
// Kept apart from database.types.ts so that file can stay byte-for-byte what
// `npm run gen:types` produces — anything hand-written there is lost on the next
// regeneration.

import type { Tables, TablesInsert, TablesUpdate } from "./database.types";

export type InvitationCodeRow = Tables<"invitation_codes">;
export type InvitationCodeInsert = TablesInsert<"invitation_codes">;

export type ProfileRow = Tables<"profiles">;
export type ProfileUpdate = TablesUpdate<"profiles">;

export type ProfileLinkRow = Tables<"profile_links">;
export type ProfileLinkInsert = TablesInsert<"profile_links">;
export type ProfileLinkUpdate = TablesUpdate<"profile_links">;

export type ProfileSkillRow = Tables<"profile_skills">;
export type ProfileSkillInsert = TablesInsert<"profile_skills">;
export type ProfileSkillUpdate = TablesUpdate<"profile_skills">;

export type BankAccountRow = Tables<"bank_accounts">;
export type BankAccountInsert = TablesInsert<"bank_accounts">;
export type BankAccountUpdate = TablesUpdate<"bank_accounts">;

export type BillingInfoRow = Tables<"billing_infos">;
export type BillingInfoInsert = TablesInsert<"billing_infos">;
export type BillingInfoUpdate = TablesUpdate<"billing_infos">;

export type DocumentRow = Tables<"documents">;
export type DocumentInsert = TablesInsert<"documents">;
export type DocumentUpdate = TablesUpdate<"documents">;

export type AnalyticsEventRow = Tables<"analytics_events">;
export type AnalyticsEventInsert = TablesInsert<"analytics_events">;

export type ContactRow = Tables<"contacts">;
export type ContactNoteRow = Tables<"contact_notes">;
export type FollowUpRow = Tables<"follow_ups">;
export type CardRow = Tables<"cards">;
export type OrganizationRow = Tables<"organizations">;
export type OrganizationInviteRow = Tables<"organization_invites">;

export type ContactInteractionRow = Tables<"contact_interactions">;
export type MessageTemplateRow = Tables<"message_templates">;
export type CampaignRow = Tables<"campaigns">;
