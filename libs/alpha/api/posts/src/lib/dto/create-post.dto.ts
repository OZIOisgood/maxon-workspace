export interface CreatePostDto {
  title: string;
  content: string;
  userId?: string; // Optional as it will be added from the request
}
