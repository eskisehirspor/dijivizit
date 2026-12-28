export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      analytics_events: {
        Row: {
          card_id: string | null
          city: string | null
          country: string | null
          created_at: string
          device: string | null
          event_type: string
          id: string
          ip_hash: string | null
          profile_id: string
          referrer: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          card_id?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          event_type: string
          id?: string
          ip_hash?: string | null
          profile_id: string
          referrer?: string | null
          visitor_id?: string | null
        }
        Update: {
          card_id?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          event_type?: string
          id?: string
          ip_hash?: string | null
          profile_id?: string
          referrer?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_accounts: {
        Row: {
          account_holder: string
          bank_name: string
          created_at: string
          iban: string
          id: string
          is_visible: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_holder: string
          bank_name: string
          created_at?: string
          iban: string
          id?: string
          is_visible?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          account_holder?: string
          bank_name?: string
          created_at?: string
          iban?: string
          id?: string
          is_visible?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      billing_infos: {
        Row: {
          company_address: string
          company_title: string
          created_at: string
          id: string
          is_visible: boolean
          tax_number: string
          tax_office: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_address: string
          company_title: string
          created_at?: string
          id?: string
          is_visible?: boolean
          tax_number: string
          tax_office: string
          updated_at?: string
          user_id: string
        }
        Update: {
          company_address?: string
          company_title?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          tax_number?: string
          tax_office?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      campaigns: {
        Row: {
          created_at: string
          ends_on: string | null
          id: string
          location: string | null
          name: string
          org_id: string | null
          owner_id: string | null
          starts_on: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_on?: string | null
          id?: string
          location?: string | null
          name: string
          org_id?: string | null
          owner_id?: string | null
          starts_on?: string | null
        }
        Update: {
          created_at?: string
          ends_on?: string | null
          id?: string
          location?: string | null
          name?: string
          org_id?: string | null
          owner_id?: string | null
          starts_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cards: {
        Row: {
          assigned_to: string | null
          campaign_id: string | null
          created_at: string
          id: string
          is_active: boolean
          kind: string
          label: string | null
          org_id: string | null
          owner_id: string | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          campaign_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          label?: string | null
          org_id?: string | null
          owner_id?: string | null
          slug?: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          campaign_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          label?: string | null
          org_id?: string | null
          owner_id?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cards_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_interactions: {
        Row: {
          contact_id: string
          created_at: string
          detail: NonNullable<Json>
          id: string
          kind: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          kind: string
          profile_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          kind?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_interactions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_interactions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_notes: {
        Row: {
          body: string
          contact_id: string
          created_at: string
          id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          contact_id: string
          created_at?: string
          id?: string
          profile_id: string
        }
        Update: {
          body?: string
          contact_id?: string
          created_at?: string
          id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_notes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_notes_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          card_id: string | null
          company: string | null
          consent_at: string | null
          created_at: string
          deal_value: number | null
          email: string | null
          full_name: string
          id: string
          last_interaction_at: string | null
          message: string | null
          met_where: string | null
          org_id: string | null
          phone: string | null
          profile_id: string
          source: string
          stage: string
          stage_changed_at: string | null
          tags: string[]
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_id?: string | null
          company?: string | null
          consent_at?: string | null
          created_at?: string
          deal_value?: number | null
          email?: string | null
          full_name: string
          id?: string
          last_interaction_at?: string | null
          message?: string | null
          met_where?: string | null
          org_id?: string | null
          phone?: string | null
          profile_id: string
          source?: string
          stage?: string
          stage_changed_at?: string | null
          tags?: string[]
          title?: string | null
          updated_at?: string
        }
        Update: {
          card_id?: string | null
          company?: string | null
          consent_at?: string | null
          created_at?: string
          deal_value?: number | null
          email?: string | null
          full_name?: string
          id?: string
          last_interaction_at?: string | null
          message?: string | null
          met_where?: string | null
          org_id?: string | null
          phone?: string | null
          profile_id?: string
          source?: string
          stage?: string
          stage_changed_at?: string | null
          tags?: string[]
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          file_name: string
          file_size: number
          id: string
          is_visible: boolean
          mime_type: string
          storage_path: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          file_name: string
          file_size: number
          id?: string
          is_visible?: boolean
          mime_type: string
          storage_path: string
          title: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          file_name?: string
          file_size?: number
          id?: string
          is_visible?: boolean
          mime_type?: string
          storage_path?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      follow_ups: {
        Row: {
          contact_id: string
          created_at: string
          done_at: string | null
          due_on: string
          id: string
          note: string | null
          profile_id: string
          reminded_at: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          done_at?: string | null
          due_on: string
          id?: string
          note?: string | null
          profile_id: string
          reminded_at?: string | null
        }
        Update: {
          contact_id?: string
          created_at?: string
          done_at?: string | null
          due_on?: string
          id?: string
          note?: string | null
          profile_id?: string
          reminded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "follow_ups_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_tokens: {
        Row: {
          name: string
          refreshed_at: string
          token: string
        }
        ComputedFields: never
        Insert: {
          name: string
          refreshed_at?: string
          token: string
        }
        Update: {
          name?: string
          refreshed_at?: string
          token?: string
        }
        Relationships: []
      }
      invitation_codes: {
        Row: {
          code_hash: string
          created_at: string
          created_by: string | null
          email: string | null
          expires_at: string | null
          id: string
          max_uses: number
          revoked_at: string | null
          use_count: number
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          max_uses?: number
          revoked_at?: string | null
          use_count?: number
        }
        Update: {
          code_hash?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          max_uses?: number
          revoked_at?: string | null
          use_count?: number
        }
        Relationships: []
      }
      invitation_redemptions: {
        Row: {
          code_id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          code_id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_redemptions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "invitation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          name: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          name: string
          profile_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          name?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      order_requests: {
        Row: {
          consent_at: string
          created_at: string
          email: string
          finish: string
          full_name: string
          id: string
          note: string | null
          paid_at: string | null
          paid_total: number | null
          phone: string
          quantity: number
          review_requested_at: string | null
          shopier_order_id: string | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          consent_at: string
          created_at?: string
          email: string
          finish: string
          full_name: string
          id?: string
          note?: string | null
          paid_at?: string | null
          paid_total?: number | null
          phone: string
          quantity: number
          review_requested_at?: string | null
          shopier_order_id?: string | null
          source?: string
          status?: string
        }
        Update: {
          consent_at?: string
          created_at?: string
          email?: string
          finish?: string
          full_name?: string
          id?: string
          note?: string | null
          paid_at?: string | null
          paid_total?: number | null
          phone?: string
          quantity?: number
          review_requested_at?: string | null
          shopier_order_id?: string | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      organization_invites: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          org_id: string
          revoked_at: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          org_id: string
          revoked_at?: string | null
          role?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          org_id?: string
          revoked_at?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_invites_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_invites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          department: string | null
          joined_at: string
          org_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          department?: string | null
          joined_at?: string
          org_id: string
          role?: string
          user_id: string
        }
        Update: {
          department?: string | null
          joined_at?: string
          org_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
          show_team: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          show_team?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          show_team?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_links: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_visible: boolean
          label: string | null
          platform: string
          profile_id: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          label?: string | null
          platform: string
          profile_id: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          label?: string | null
          platform?: string
          profile_id?: string
          updated_at?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_links_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_products: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_path: string | null
          is_visible: boolean
          price: string | null
          profile_id: string
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_path?: string | null
          is_visible?: boolean
          price?: string | null
          profile_id: string
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_path?: string | null
          is_visible?: boolean
          price?: string | null
          profile_id?: string
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_products_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_skills: {
        Row: {
          created_at: string
          display_order: number
          id: string
          name: string
          profile_id: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          name: string
          profile_id: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          profile_id?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_skills_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          about: string | null
          address: string | null
          avatar_path: string | null
          company: string | null
          cover_path: string | null
          created_at: string
          full_name: string | null
          id: string
          is_published: boolean
          locale: string
          plan: string
          pro_until: string | null
          public_id: string
          skills_section_title: string
          theme: string
          title: string | null
          updated_at: string
          vanity_slug: string | null
          weekly_digest: boolean
        }
        ComputedFields: never
        Insert: {
          about?: string | null
          address?: string | null
          avatar_path?: string | null
          company?: string | null
          cover_path?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          is_published?: boolean
          locale?: string
          plan?: string
          pro_until?: string | null
          public_id: string
          skills_section_title?: string
          theme?: string
          title?: string | null
          updated_at?: string
          vanity_slug?: string | null
          weekly_digest?: boolean
        }
        Update: {
          about?: string | null
          address?: string | null
          avatar_path?: string | null
          company?: string | null
          cover_path?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          is_published?: boolean
          locale?: string
          plan?: string
          pro_until?: string | null
          public_id?: string
          skills_section_title?: string
          theme?: string
          title?: string | null
          updated_at?: string
          vanity_slug?: string | null
          weekly_digest?: boolean
        }
        Relationships: []
      }
      site_events: {
        Row: {
          campaign: string | null
          country: string | null
          created_at: string
          device: string | null
          id: number
          item: string | null
          path: string
          ref_host: string | null
          session: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          id?: never
          item?: string | null
          path: string
          ref_host?: string | null
          session?: string | null
          type: string
        }
        Update: {
          campaign?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          id?: never
          item?: string | null
          path?: string
          ref_host?: string | null
          session?: string | null
          type?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_org_invite: { Args: { p_invite_id: string }; Returns: string }
      admin_site_summary: { Args: { p_days: number }; Returns: Json }
      assign_team_contact: {
        Args: { p_contact: string; p_to: string }
        Returns: undefined
      }
      email_has_account: { Args: { p_email: string }; Returns: boolean }
      generate_public_id: { Args: { id_length?: number }; Returns: string }
      get_my_org_invites: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          id: string
          org_id: string
          org_name: string
          role: string
        }[]
      }
      get_org_members: {
        Args: { p_org: string }
        Returns: {
          department: string
          email: string
          full_name: string
          is_published: boolean
          joined_at: string
          public_id: string
          role: string
          title: string
          user_id: string
        }[]
      }
      get_own_analytics_detail: { Args: { p_days?: number }; Returns: Json }
      get_own_analytics_summary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_public_card: { Args: { p_public_id: string }; Returns: Json }
      get_public_team: { Args: { p_public_id: string }; Returns: Json }
      grant_pro_by_email: {
        Args: { p_days?: number; p_email: string }
        Returns: boolean
      }
      is_org_admin: { Args: { p_org: string }; Returns: boolean }
      is_org_member: { Args: { p_org: string }; Returns: boolean }
      is_pro: { Args: { p_profile: string }; Returns: boolean }
      public_id_for_slug: { Args: { p_slug: string }; Returns: string }
      record_card_event: {
        Args: {
          p_city?: string
          p_country?: string
          p_device?: string
          p_event_type: string
          p_public_id: string
          p_source?: string
          p_visitor_id?: string
        }
        Returns: boolean
      }
      redeem_invitation_for_signup: {
        Args: {
          p_email: string
          p_invitation_code: string
          p_provider: string
          p_user_id: string
        }
        Returns: undefined
      }
      resolve_card: {
        Args: { p_slug: string }
        Returns: {
          card_id: string
          org_id: string
          profile_id: string
        }[]
      }
      set_member_department: {
        Args: { p_department: string; p_org: string; p_user: string }
        Returns: undefined
      }
      submit_card_contact: {
        Args: {
          p_company: string
          p_email: string
          p_full_name: string
          p_message: string
          p_phone: string
          p_public_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

