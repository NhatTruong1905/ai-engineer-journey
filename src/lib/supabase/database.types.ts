export type SessionRow = {
  id: string;
  user_id: string;
  topic_id: string;
  studied_at: string;
  duration_minutes: number;
  summary: string;
  source_local_id: string | null;
  created_at: string;
  updated_at: string;
};
export type Database = {
  public: {
    Tables: {
      study_sessions: {
        Row: SessionRow;
        Insert: Pick<
          SessionRow,
          'id' | 'user_id' | 'topic_id' | 'studied_at' | 'duration_minutes' | 'summary'
        > & { source_local_id?: string | null };
        Update: Partial<
          Pick<SessionRow, 'topic_id' | 'studied_at' | 'duration_minutes' | 'summary'>
        >;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
