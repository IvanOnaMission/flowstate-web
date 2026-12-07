import BlogPost, { postMetadata } from "@/components/BlogPost";
import aiReceptionistForTradies from "@/content/posts/ai-receptionist-for-tradies";

export const metadata = postMetadata(aiReceptionistForTradies);

export default function Page() {
  return <BlogPost post={aiReceptionistForTradies} />;
}
