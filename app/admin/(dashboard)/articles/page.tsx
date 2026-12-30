import Link from "next/link";
import { deleteArticleAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import {
  contentStatusLabel,
  contentStatusTone,
  formatDate,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { ArticleRow } from "@/types/database";

export default async function AdminArticlesPage() {
  let articles: ArticleRow[] = [];
  let databaseError = false;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      databaseError = true;
    } else {
      articles = (data ?? []) as ArticleRow[];
    }
  } catch {
    databaseError = true;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
            Admin · Insights
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
            Articles
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
            Insights articles for the Design, Development and Translation
            shelves. Published articles appear on /insights automatically.
          </p>
        </div>
        <Button href="/admin/articles/new">New article</Button>
      </div>

      {databaseError ? (
        <p
          role="alert"
          className="mt-8 border-2 border-brand-navy bg-white px-5 py-4 text-sm leading-relaxed text-brand-navy/80"
        >
          <strong className="text-brand-navy">Couldn&apos;t load articles.</strong>{" "}
          The database could not be reached from this environment. On the
          deployed website this list will load normally.
        </p>
      ) : null}

      {articles.length > 0 ? (
        <ul className="mt-10 space-y-4">
          {articles.map((article) => (
            <li
              key={article.id}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 border-2 border-brand-navy bg-white px-5 py-4"
            >
              <div className="min-w-0 flex-1 basis-64">
                <Link
                  href={`/admin/articles/${article.id}`}
                  className="font-display text-lg font-extrabold tracking-tight text-brand-navy underline-offset-4 hover:text-brand-purple hover:underline"
                >
                  {article.title}
                </Link>
                <p className="mt-0.5 text-xs text-brand-navy/55">
                  /insights/{article.slug} · updated{" "}
                  {formatDate(article.updated_at)}
                </p>
                <p className="mt-1.5">
                  <StatusPill tone="muted">{article.category}</StatusPill>
                </p>
              </div>
              <StatusPill tone={contentStatusTone(article.status)}>
                {contentStatusLabel(article.status)}
              </StatusPill>
              <div className="flex items-center gap-3">
                <Button
                  href={`/admin/articles/${article.id}`}
                  variant="secondary"
                  className="px-4"
                >
                  Edit
                </Button>
                <DeleteButton
                  action={deleteArticleAction}
                  id={article.id}
                  confirmMessage={`Delete "${article.title}" permanently? This cannot be undone.`}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : databaseError ? null : (
        <div className="mt-10">
          <EmptyState title="No articles yet">
            <p>
              Write the first Insights article — it starts as a draft and
              only reaches the public site when you publish it. Categories
              without published articles stay marked &ldquo;in
              preparation&rdquo; in the meantime.
            </p>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
