import Link from "next/link"
import { ArrowRight, Calendar, User, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business: Trends to Watch",
    slug: "future-of-ai-in-business",
    excerpt:
      "Explore the emerging trends in artificial intelligence and how they're reshaping business operations and strategy.",
    image: "/blog_future_ai_business.jpg?height=400&width=600",
    date: "May 15, 2023",
    author: "Alex Johnson",
    readTime: "8 min read",
    category: "Artificial Intelligence",
    featured: true,
  },
  {
    id: 2,
    title: "Building Scalable Cloud Infrastructure: Best Practices",
    slug: "building-scalable-cloud-infrastructure",
    excerpt:
      "Learn the best practices for designing and implementing cloud infrastructure that can scale with your business needs.",
    image: "/blog_building_scalable_cloud.jpg?height=400&width=600",
    date: "April 28, 2023",
    author: "Samantha Lee",
    readTime: "10 min read",
    category: "Cloud Computing",
    featured: true,
  },
  {
    id: 3,
    title: "Mobile App Development: Native vs. Cross-Platform",
    slug: "mobile-app-development-native-vs-cross-platform",
    excerpt: "A comprehensive comparison of native and cross-platform approaches to mobile app development.",
    image: "/webinars6.jpeg?height=400&width=600",
    date: "April 15, 2023",
    author: "David Rodriguez",
    readTime: "7 min read",
    category: "Mobile Development",
    featured: false,
  },
  {
    id: 4,
    title: "Cybersecurity in the Age of Remote Work",
    slug: "cybersecurity-in-the-age-of-remote-work",
    excerpt: "Addressing the unique cybersecurity challenges that arise in remote and hybrid work environments.",
    image: "/webinars1.jpeg?height=400&width=600",
    date: "March 30, 2023",
    author: "Michelle Chen",
    readTime: "9 min read",
    category: "Cybersecurity",
    featured: false,
  },
  {
    id: 5,
    title: "The Role of DevOps in Digital Transformation",
    slug: "role-of-devops-in-digital-transformation",
    excerpt: "How DevOps practices are accelerating digital transformation initiatives across industries.",
    image: "/webinars2.jpeg?height=400&width=600",
    date: "March 18, 2023",
    author: "James Wilson",
    readTime: "6 min read",
    category: "DevOps",
    featured: false,
  },
  {
    id: 6,
    title: "Blockchain Beyond Cryptocurrency: Enterprise Applications",
    slug: "blockchain-beyond-cryptocurrency",
    excerpt: "Exploring the practical applications of blockchain technology in enterprise environments.",
    image: "/webinars3.jpeg?height=400&width=600",
    date: "March 5, 2023",
    author: "Sarah Johnson",
    readTime: "8 min read",
    category: "Blockchain",
    featured: false,
  },
  {
    id: 7,
    title: "User Experience Design: Principles for Digital Products",
    slug: "user-experience-design-principles",
    excerpt: "Key principles and best practices for designing exceptional user experiences in digital products.",
    image: "/webinars4.jpeg?height=400&width=600",
    date: "February 20, 2023",
    author: "Emily Wong",
    readTime: "7 min read",
    category: "UX/UI Design",
    featured: false,
  },
  {
    id: 8,
    title: "The Impact of 5G on IoT Development",
    slug: "impact-of-5g-on-iot-development",
    excerpt: "How 5G technology is revolutionizing the Internet of Things and enabling new use cases.",
    image: "/webinars4.jpeg?height=400&width=600",
    date: "February 8, 2023",
    author: "Michael Chen",
    readTime: "9 min read",
    category: "IoT",
    featured: false,
  },
]

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <section className="py-20 bg-gradient-to-r from-secondary to-primary text-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl py-3 md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Our Blog
            </h1>
            <p className="text-lg text-gray-300">
              Insights, tutorials, and industry news to keep you informed about the latest in technology and digital
              innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Articles</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block rounded-xl overflow-hidden border border-gray-200 hover:border-primary/20 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/80 text-white text-xs font-medium mb-3">
                        {post.category}
                      </span>
                      <h3 className="text-xl font-bold text-white">{post.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center mr-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center mr-4">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center text-primary group-hover:text-accent transition-colors duration-300">
                    <span className="font-medium">Read more</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Regular Posts */}
      <section className="py-10 pb-20">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block rounded-xl overflow-hidden border border-gray-200 hover:border-primary/20 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/80 text-white text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center mr-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{post.author}</span>
                    <div className="flex items-center text-primary group-hover:text-accent transition-colors duration-300">
                      <span className="font-medium text-sm">Read more</span>
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white group">
              Load More Articles <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-600 mb-8">
              Stay up-to-date with the latest insights, tutorials, and industry news delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

