import { Suspense } from "react"
import { SearchInput } from "./components/SearchInput"
import { UsersContent } from "./components/UsersContent"
import { Loader } from "./components/Loader"

type PageProps = {
  searchParams: Promise<{ search?: string }>
}

export const Home = async ({ searchParams }: PageProps) => {
  const params = await searchParams
  const searchQuery = params.search || ""

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-6 text-3xl font-bold text-gray-900">
            Список пользователей
          </h1>
          <Suspense
            fallback={
              <div className="h-12 w-full rounded-lg bg-gray-200 animate-pulse" />
            }
          >
            <SearchInput />
          </Suspense>
        </div>

        <Suspense fallback={<Loader />}>
          <UsersContent searchQuery={searchQuery} />
        </Suspense>
      </div>
    </div>
  )
}

export default Home
