export interface User {
  id?: number;
  name: string;
  username: string;
  email: string;
}

export interface Post {
  id?: number;
  userId: number;
  title: string;
}
export interface UserFormProps {
  selectedUser?: User | null;
  onSave: (user: User) => void;
  onCancel: () => void;
}

export interface PostFormProps {
  selectedPost?: Post | null;
  onSave: (post: Post) => void;
  onCancel: () => void;
  users: User[];
}
