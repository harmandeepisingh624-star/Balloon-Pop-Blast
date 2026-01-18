export function CloudBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cloud 1 */}
      <div className="absolute top-[10%] left-[10%] opacity-80 animate-float">
        <div className="w-24 h-24 bg-white rounded-full blur-xl absolute" />
        <div className="w-32 h-20 bg-white rounded-full absolute -left-10 top-2" />
        <div className="w-24 h-24 bg-white rounded-full absolute left-10 top-2" />
      </div>

      {/* Cloud 2 */}
      <div className="absolute top-[30%] right-[15%] opacity-60 animate-float-delayed scale-150">
        <div className="w-24 h-24 bg-white rounded-full blur-xl absolute" />
        <div className="w-32 h-20 bg-white rounded-full absolute -left-10 top-2" />
        <div className="w-24 h-24 bg-white rounded-full absolute left-10 top-2" />
      </div>

      {/* Cloud 3 */}
      <div className="absolute bottom-[20%] left-[20%] opacity-40 animate-float scale-75">
        <div className="w-24 h-24 bg-white rounded-full blur-xl absolute" />
        <div className="w-32 h-20 bg-white rounded-full absolute -left-10 top-2" />
        <div className="w-24 h-24 bg-white rounded-full absolute left-10 top-2" />
      </div>
    </div>
  );
}
