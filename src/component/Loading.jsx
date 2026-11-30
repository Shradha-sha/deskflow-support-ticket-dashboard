
const Loading = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>

        <p className="text-gray-500">
          Loading tickets...
        </p>
      </div>
    </div>
  );
};

export default Loading;
