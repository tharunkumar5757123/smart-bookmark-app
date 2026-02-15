export type BookmarkRow = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  created_at: string;
};

export type BookmarkInsert = {
  title: string;
  url: string;
  user_id: string;
};

export type Database = {
  public: {
    Tables: {
      bookmarks: {
        Row: BookmarkRow;
        Insert: BookmarkInsert;
        Update: Partial<BookmarkInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
