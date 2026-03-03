import { CarDetailClient } from "./CarDetailClient";

// Server component — await params theo chuẩn Next.js 15+
export default async function CarDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    return <CarDetailClient slug={slug} />;
}
