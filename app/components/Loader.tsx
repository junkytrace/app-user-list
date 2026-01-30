export const Loader = () => {
  return (
    <div className="w-full max-w-2xl space-y-3">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="flex-1 space-y-2">
            <div className="h-6 w-48 rounded bg-gray-200 animate-pulse" />
            <div className="h-4 w-64 rounded bg-gray-200 animate-pulse" />
          </div>
          <div className="ml-4 h-10 w-32 rounded-lg bg-gray-200 animate-pulse" />
        </div>
      ))}
    </div>
  )
}
