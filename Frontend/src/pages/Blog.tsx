import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  collection,
  getDocs,
  orderBy,
  query,
  type DocumentData,
} from "firebase/firestore"
import { db } from "../firebase"

type BlogDoc = {
  id: string
  title: string
  content: string
  image: string
  createdAt?: DocumentData
  author?: string
}

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogDoc[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true)
        const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"))
        const snap = await getDocs(q)

        const items: BlogDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as any),
        }))

        setBlogs(items)
        setError(null)
      } catch (e: any) {
        setError(e?.message ?? "Failed to load blog posts.")
      } finally {
        setLoading(false)
      }
    }

    run()
  }, [])

  return (
    <main className="py-24">
      <div className="container-main">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Blog
          </h1>
          <p className="mt-3 text-slate-500">
            Latest updates from Pixel Craft Memories
          </p>
        </div>

        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-600">
            Loading blog posts...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-600">
            No posts yet.
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => {
              const content = blog.content ?? ""
              const short = content.length > 140 ? `${content.slice(0, 140)}...` : content
              const created =
                blog.createdAt && typeof (blog.createdAt as any).toDate === "function"
                  ? (blog.createdAt as any).toDate()
                  : null

              return (
                <Link
                  key={blog.id}
                  to={`/blog/${blog.id}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-48 bg-slate-100" />
                  )}

                  <div className="p-6 space-y-4">
                    <div className="text-sm text-slate-500">
                      {created ? created.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—"}
                      {blog.author ? ` • ${blog.author}` : ""}
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{blog.title}</h2>
                    <p className="text-slate-600">{short || "—"}</p>
                    <div className="text-blue-700 font-semibold group-hover:underline">
                      Read more →
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}

