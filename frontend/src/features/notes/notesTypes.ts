export interface Note {
  id: string;
  title: string;
  body: string;
  user_id: string;

  category_id: string | null;
  category_name: string | null;

  tag_ids: string[];
  tag_names: string[];

  created_at: string;
  updated_at: string;
}

export interface NoteCreate{
    title:string;
    body:string;
    category_id?:string|null;
    tag_ids?:string[]|null;
}

export interface NoteUpdate {
  title?: string;
  body?: string;
  category_id?: string | null;
  tag_ids?: string[];
}