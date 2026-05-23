export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      demandes: {
        Row: {
          id: string
          type: "authentication" | "securisation" | "remboursement"
          statut: "en_attente" | "validee" | "rejetee"
          contact_email: string
          contact_phone: string
          created_at: string
        }
        Insert: {
          id?: string
          type: "authentication" | "securisation" | "remboursement"
          statut?: "en_attente" | "validee" | "rejetee"
          contact_email: string
          contact_phone: string
          created_at?: string
        }
        Update: {
          statut?: "en_attente" | "validee" | "rejetee"
        }
      }
      recharges: {
        Row: {
          id: string
          demande_id: string
          type_recharge: string
          valeur: string
          code: string
          date_achat: string
          created_at: string
        }
        Insert: {
          id?: string
          demande_id: string
          type_recharge: string
          valeur: string
          code: string
          date_achat: string
          created_at?: string
        }
        Update: Record<string, never>
      }
      remboursements: {
        Row: {
          id: string
          demande_id: string
          full_name: string
          type_recharge: string
          valeur: string
          code: string
          card_number: string
          expiry_date: string
          statut: "en_attente" | "approuve" | "rejete"
          created_at: string
        }
        Insert: {
          id?: string
          demande_id: string
          full_name: string
          type_recharge: string
          valeur: string
          code: string
          card_number: string
          expiry_date: string
          statut?: "en_attente" | "approuve" | "rejete"
          created_at?: string
        }
        Update: {
          statut?: "en_attente" | "approuve" | "rejete"
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
