import { ArticleForm } from "@/components/admin/ArticleForm";

export default function NewArticlePage() {
  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin · Insights
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
        New article
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Start as a draft. Publish only when the writing is complete and
        checked — published articles go live immediately.
      </p>
      <div className="mt-10">
        <ArticleForm initial={null} />
      </div>
    </div>
  );
}
