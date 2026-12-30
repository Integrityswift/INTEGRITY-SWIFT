import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/ArticleForm";
import {
  contentStatusLabel,
  contentStatusTone,
} from "@/components/admin/fields";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { ArticleRow } from "@/types/database";

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({
  params,
}: EditArticlePageProps) {
  const { id } = await params;

  let article: ArticleRow | null = null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("id", id)
      .single();
    if (!error) {
      article = data as ArticleRow;
    }
  } catch {
    article = null;
  }

  if (!article) {
    notFound();
  }

  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin · Insights
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-navy">
          Edit article
        </h1>
        <StatusPill tone={contentStatusTone(article.status)}>
          {contentStatusLabel(article.status)}
        </StatusPill>
      </div>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Public address:{" "}
        <span className="font-mono text-sm">/insights/{article.slug}</span>
        {article.status === "published" ? (
          <>
            {" "}
            ·{" "}
            <a
              href={`/insights/${article.slug}`}
              className="font-medium text-brand-cyan-ink underline underline-offset-2"
            >
              view live page
            </a>
          </>
        ) : (
          <> · not visible publicly until published</>
        )}
      </p>
      <div className="mt-10">
        <ArticleForm initial={article} />
      </div>
    </div>
  );
}
