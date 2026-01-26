// src/components/SkeletonLoader.jsx
const SkeletonLoader = ({ type = "card" }) => {
  if (type === "card") {
    return (
      <div className="card animate-pulse">
        <div className="h-6 bg-gray-200 rounded-lg w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-2/3 mb-4"></div>
        <div className="flex gap-2 mb-4">
          <div className="h-6 bg-gray-200 rounded-full w-20"></div>
          <div className="h-6 bg-gray-200 rounded-full w-24"></div>
          <div className="h-6 bg-gray-200 rounded-full w-16"></div>
        </div>
        <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
      </div>
    );
  }

  if (type === "job-card") {
    return (
      <div className="card animate-pulse">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="h-7 bg-gray-200 rounded-lg w-3/4 mb-3"></div>
            <div className="h-5 bg-gray-200 rounded-lg w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded-lg w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded-lg w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded-lg w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded-lg w-5/6 mb-4"></div>
            <div className="flex gap-2 mb-3">
              <div className="h-6 bg-gray-200 rounded-full w-20"></div>
              <div className="h-6 bg-gray-200 rounded-full w-24"></div>
            </div>
          </div>
          <div className="h-10 bg-gray-200 rounded-xl w-28"></div>
        </div>
      </div>
    );
  }

  return null;
};

export default SkeletonLoader;









