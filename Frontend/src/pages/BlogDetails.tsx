import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import {
  addDoc,
  collection,
  getDoc,
  doc,
  orderBy,
  query,
  serverTimestamp,
  where,
  type DocumentData,
  onSnapshot,
} from "firebase/firestore"
import { db } from "../firebase"

type BlogDoc = {
  title: string
  content: string
  image: string
  createdAt?: DocumentData
  author?: string
}

type CommentDoc = {
  id: string
  blogId: string
  name: string
  message: string
  status: "pending" | "approved"
  createdAt?: DocumentData
}

export default function BlogDetails() {
  const { id } = useParams<{ id: string }>()
  const blogId = id ?? ""

  const [blog, setBlog] = useState<BlogDoc | null>(null)
  const [loadingBlog, setLoadingBlog] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [comments, setComments] = useState<CommentDoc[]>([])
  const [loadingComments, setLoadingComments] = useState(true)

  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const createdDate = useMemo(() => {
    if (!blog?.createdAt) return null
    const dt = (blog.createdAt as any).toDate?.()
    return dt ?? null
  }, [blog])

  useEffect(() => {
    const run = async () => {
      try {
        setLoadingBlog(true)
        setError(null)

        const ref = await getDoc(doc(db, "blogs", blogId))
        if (!ref.exists()) {
          setError("Blog post not found.")
          setBlog(null)
          return
        }

        setBlog(ref.data() as BlogDoc)
      } catch (e: any) {
        setError(e?.message ?? "Failed to load blog post.")
      } finally {
        setLoadingBlog(false)
      }
    }

    if (blogId) run()
  }, [blogId])

  useEffect(() => {
    if (!blogId) return

    try {
      setLoadingComments(true)
      const q = query(
        collection(db, "comments"),
        where("blogId", "==", blogId),
        where("status", "==", "approved"),
        orderBy("createdAt", "desc"),
      )

      const unsub = onSnapshot(
        q,
        (snap) => {
          const items: CommentDoc[] = snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as any),
          }))
          setComments(items)
          setLoadingComments(false)
        },
        () => {
          setLoadingComments(false)
        },
      )

      return () => unsub()
    } catch {
      setLoadingComments(false)
    }
  }, [blogId])

  const handleSubmitComment = async (e: FormEvent) => {
    e.preventDefault()

    if (!blogId) return
    if (!name.trim() || !message.trim()) {
      setToast({ message: "Please enter your name and comment.", type: "error" })
      return
    }

    try {
      await addDoc(collection(db, "comments"), {
        blogId,
        name: name.trim(),
        message: message.trim(),
        status: "pending",
        createdAt: serverTimestamp(),
      })

      setName("")
      setMessage("")
      setToast({ message: "Comment submitted for moderation.", type: "success" })
    } catch (err: any) {
      setToast({ message: err?.message ?? "Failed to submit comment.", type: "error" })
    }
  }

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <main className="py-24">
      <div className="container-main">
        <div className="mb-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-blue-700 hover:underline font-semibold"
          >
            ← Back to Blog
          </Link>
        </div>

        {loadingBlog && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-600">
            Loading...
          </div>
        )}

        {!loadingBlog && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {!loadingBlog && !error && blog && (
          <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-72 object-cover"
              />
            )}

            <div className="p-8 space-y-6">
              <div className="text-sm text-slate-500">
                {createdDate ? createdDate.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—"}
                {blog.author ? ` • ${blog.author}` : ""}
              </div>

              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
                {blog.title}
              </h1>

              <div className="text-slate-700 whitespace-pre-wrap leading-7">
                {blog.content}
              </div>
            </div>
          </article>
        )}

        {/* Comments */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl font-black text-slate-900">Comments</h2>
            <p className="text-slate-500 text-sm">Only approved comments are visible.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {loadingComments && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
                  Loading comments...
                </div>
              )}

              {!loadingComments && comments.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
                  No comments yet.
                </div>
              )}

              {!loadingComments &&
                comments.map((c) => {
                  const dt = (c.createdAt as any)?.toDate?.()
                  return (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="font-bold text-slate-900">{c.name}</div>
                        <div className="text-xs text-slate-500">
                          {dt
                            ? dt.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
                            : "—"}
                        </div>
                      </div>
                      <div className="text-slate-700 whitespace-pre-wrap leading-7">{c.message}</div>
                    </div>
                  )
                })}
            </div>

            <div className="lg:col-span-1">
              <form
                onSubmit={handleSubmitComment}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
              >
                <h3 className="text-lg font-black text-slate-900">Add a comment</h3>

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your comment..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </section>

        {toast && (
          <div
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] rounded-2xl px-5 py-3 text-white shadow-lg ${
              toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
            }`}
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </div>
        )}
      </div>
    </main>
  )
}

