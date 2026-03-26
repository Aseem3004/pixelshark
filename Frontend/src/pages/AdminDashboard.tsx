import { useEffect, useMemo, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore"
import { signInWithEmailAndPassword, onAuthStateChanged, type User } from "firebase/auth"
import { auth, db } from "../firebase"

type Blog = {
  id: string
  title: string
  content: string
  image: string
  createdAt?: any
  author?: string
}

type Comment = {
  id: string
  blogId: string
  name: string
  message: string
  status: "pending" | "approved"
  createdAt?: any
}

export default function AdminDashboard() {
  const navigate = useNavigate()

  const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL as string | undefined) ?? ""

  const [authUser, setAuthUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)

  const isAdmin = useMemo(() => {
    if (!authUser?.email) return false
    if (!adminEmail) return false
    return authUser.email.toLowerCase() === adminEmail.toLowerCase()
  }, [authUser?.email, adminEmail])

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [loggingIn, setLoggingIn] = useState(false)

  const [blogs, setBlogs] = useState<Blog[]>([])
  const [blogsLoading, setBlogsLoading] = useState(true)

  const [comments, setComments] = useState<Comment[]>([])
  const [commentsLoading, setCommentsLoading] = useState(true)

  const [newTitle, setNewTitle] = useState("")
  const [newImage, setNewImage] = useState("")
  const [newContent, setNewContent] = useState("")
  const [addingBlog, setAddingBlog] = useState(false)

  const closeToastSoon = () => {
    setTimeout(() => setToast(null), 2600)
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user)
      setAuthLoading(false)
    })

    return () => unsub()
  }, [])

  useEffect(() => {
    if (authLoading) return
    if (!authUser) return
    if (!isAdmin) navigate("/")
  }, [authLoading, authUser, isAdmin, navigate])

  useEffect(() => {
    if (!isAdmin) return

    const blogsQ = query(collection(db, "blogs"), orderBy("createdAt", "desc"))
    const unsubBlogs = onSnapshot(blogsQ, (snap) => {
      const items: Blog[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
      setBlogs(items)
      setBlogsLoading(false)
    })

    const commentsQ = query(collection(db, "comments"), orderBy("createdAt", "desc"))
    const unsubComments = onSnapshot(commentsQ, (snap) => {
      const items: Comment[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
      setComments(items)
      setCommentsLoading(false)
    })

    return () => {
      unsubBlogs()
      unsubComments()
    }
  }, [isAdmin])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    if (loggingIn) return
    if (!loginEmail.trim() || !loginPassword) return

    try {
      setLoggingIn(true)
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword)
      setToast({ message: "Login successful.", type: "success" })
      closeToastSoon()
    } catch (err: any) {
      setToast({ message: err?.message ?? "Login failed.", type: "error" })
      closeToastSoon()
    } finally {
      setLoggingIn(false)
    }
  }

  const handleAddBlog = async (e: FormEvent) => {
    e.preventDefault()
    if (!authUser) return
    if (!newTitle.trim() || !newImage.trim() || !newContent.trim()) {
      setToast({ message: "Please fill title, image URL, and content.", type: "error" })
      closeToastSoon()
      return
    }

    try {
      setAddingBlog(true)
      await addDoc(collection(db, "blogs"), {
        title: newTitle.trim(),
        image: newImage.trim(),
        content: newContent.trim(),
        createdAt: serverTimestamp(),
        author: authUser.displayName || authUser.email,
      })

      setNewTitle("")
      setNewImage("")
      setNewContent("")

      setToast({ message: "Blog post added.", type: "success" })
      closeToastSoon()
    } catch (err: any) {
      setToast({ message: err?.message ?? "Failed to add blog.", type: "error" })
      closeToastSoon()
    } finally {
      setAddingBlog(false)
    }
  }

  const handleDeleteBlog = async (blogId: string) => {
    if (!confirm("Delete this blog post?")) return

    try {
      await deleteDoc(doc(db, "blogs", blogId))

      // Best-effort cleanup: delete comments tied to the blog.
      const q = query(collection(db, "comments"), where("blogId", "==", blogId))
      const snap = await getDocs(q)
      await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)))

      setToast({ message: "Blog deleted.", type: "success" })
      closeToastSoon()
    } catch (err: any) {
      setToast({ message: err?.message ?? "Failed to delete blog.", type: "error" })
      closeToastSoon()
    }
  }

  const handleApproveComment = async (commentId: string) => {
    try {
      await updateDoc(doc(db, "comments", commentId), { status: "approved" })
      setToast({ message: "Comment approved.", type: "success" })
      closeToastSoon()
    } catch (err: any) {
      setToast({ message: err?.message ?? "Failed to approve comment.", type: "error" })
      closeToastSoon()
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Delete this comment?")) return

    try {
      await deleteDoc(doc(db, "comments", commentId))
      setToast({ message: "Comment deleted.", type: "success" })
      closeToastSoon()
    } catch (err: any) {
      setToast({ message: err?.message ?? "Failed to delete comment.", type: "error" })
      closeToastSoon()
    }
  }

  if (authLoading) {
    return (
      <main className="py-24">
        <div className="container-main">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-600">
            Loading...
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="py-24">
      <div className="container-main">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Admin Dashboard
          </h1>
          <p className="mt-3 text-slate-500">
            Add blogs and moderate comments
          </p>
        </div>

        {!authUser && (
          <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-2">Admin Login</h2>
            <p className="text-slate-500 mb-6">
              Only the admin email can access this panel.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                type="email"
                placeholder="Admin Email"
                className="w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <input
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <button
                disabled={loggingIn}
                className="w-full py-3 rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300 disabled:opacity-60"
              >
                {loggingIn ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {!adminEmail && (
              <div className="mt-4 text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3">
                <div className="font-semibold">Admin email not set</div>
                <div>Set `VITE_ADMIN_EMAIL` in your environment to enable admin access.</div>
              </div>
            )}
          </div>
        )}

        {authUser && !isAdmin && (
          <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center">
            <div className="text-slate-700 font-semibold">Redirecting...</div>
          </div>
        )}

        {isAdmin && (
          <div className="space-y-12">
            <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-black text-slate-900">Add New Blog</h2>
              </div>

              <form onSubmit={handleAddBlog} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Title"
                  className="md:col-span-2 w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <input
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="Image URL"
                  className="w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <div className="md:col-span-1" />
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Content"
                  rows={8}
                  className="md:col-span-2 w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />

                <div className="md:col-span-2 flex items-center justify-end">
                  <button
                    disabled={addingBlog}
                    type="submit"
                    className="px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300 disabled:opacity-60"
                  >
                    {addingBlog ? "Adding..." : "Submit"}
                  </button>
                </div>
              </form>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-black text-slate-900 mb-2">All Blogs</h2>
                <p className="text-slate-500 mb-6">Delete posts if needed.</p>

                {blogsLoading ? (
                  <div className="text-slate-600">Loading blogs...</div>
                ) : blogs.length === 0 ? (
                  <div className="text-slate-600">No blogs yet.</div>
                ) : (
                  <div className="space-y-4">
                    {blogs.map((b) => {
                      const dt = b.createdAt?.toDate?.() ?? null
                      return (
                        <div
                          key={b.id}
                          className="rounded-2xl border border-slate-200 overflow-hidden"
                        >
                          {b.image ? (
                            <img src={b.image} alt={b.title} className="w-full h-40 object-cover" />
                          ) : null}
                          <div className="p-5 space-y-3">
                            <div className="font-bold text-slate-900">{b.title}</div>
                            <div className="text-xs text-slate-500">
                              {dt ? dt.toLocaleDateString() : "—"}
                            </div>
                            <div className="flex items-center justify-between gap-4">
                              <button
                                className="text-blue-700 hover:underline font-semibold"
                                type="button"
                                onClick={() => navigate(`/blog/${b.id}`)}
                              >
                                View
                              </button>
                              <button
                                className="text-red-700 hover:underline font-semibold"
                                type="button"
                                onClick={() => handleDeleteBlog(b.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Comments Moderation</h2>
                <p className="text-slate-500 mb-6">Approve or delete pending/approved comments.</p>

                {commentsLoading ? (
                  <div className="text-slate-600">Loading comments...</div>
                ) : comments.length === 0 ? (
                  <div className="text-slate-600">No comments yet.</div>
                ) : (
                  <div className="space-y-4">
                    {comments.map((c) => {
                      const dt = c.createdAt?.toDate?.() ?? null
                      return (
                        <div
                          key={c.id}
                          className="rounded-2xl border border-slate-200 p-5 space-y-3"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="font-bold text-slate-900">{c.name}</div>
                            <div className="text-xs text-slate-500">
                              {dt ? dt.toLocaleDateString() : "—"}
                            </div>
                          </div>
                          <div className="text-slate-700 whitespace-pre-wrap leading-7">{c.message}</div>
                          <div className="flex items-center justify-between gap-4">
                            <div className="text-sm font-semibold">
                              <span
                                className={`px-3 py-1 rounded-full ${
                                  c.status === "approved"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                    : "bg-amber-50 text-amber-700 border border-amber-100"
                                }`}
                              >
                                {c.status}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                disabled={c.status === "approved"}
                                onClick={() => handleApproveComment(c.id)}
                                className="px-4 py-2 rounded-full text-white font-semibold bg-blue-600 disabled:opacity-60 disabled:hover:shadow-none hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteComment(c.id)}
                                className="px-4 py-2 rounded-full text-red-700 font-semibold border border-red-200 hover:bg-red-50 transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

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

