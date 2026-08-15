import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

const VALID_POST_TYPES = ["portfolio", "layanan", "testimoni", "desainer", "faq"] as const;

type RevalidateBody = {
  secret?: string;
  postType?: string;
  slug?: string;
};

export async function POST(request: Request) {
  let body: RevalidateBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Body harus berupa JSON valid" },
      { status: 400 }
    );
  }

  const { secret, postType, slug } = body;

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  if (!postType || !VALID_POST_TYPES.includes(postType as (typeof VALID_POST_TYPES)[number])) {
    return NextResponse.json(
      { message: `postType tidak dikenali: "${postType ?? ""}". Valid: ${VALID_POST_TYPES.join(", ")}` },
      { status: 400 }
    );
  }

  try {
    switch (postType) {
      case "portfolio":
        revalidatePath("/portfolio");
        revalidatePath("/");
        if (slug) revalidatePath(`/portfolio/${slug}`);
        break;
      case "layanan":
        revalidatePath("/layanan");
        revalidatePath("/");
        if (slug) revalidatePath(`/layanan/${slug}`);
        break;
      case "testimoni":
        revalidatePath("/");
        break;
      case "desainer":
        revalidatePath("/tentang");
        revalidatePath("/portfolio", "layout");
        break;
      case "faq":
        revalidatePath("/faq");
        break;
    }
  } catch (error) {
    console.error("revalidate failed:", error);
    return NextResponse.json(
      { message: "Revalidation gagal" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    revalidated: true,
    postType,
    slug: slug ?? null,
    now: Date.now(),
  });
}

export async function GET() {
  return NextResponse.json({ message: "Method Not Allowed" }, { status: 405 });
}
