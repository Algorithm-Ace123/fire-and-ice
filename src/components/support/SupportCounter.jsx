export function SupportCounter({ initialCount }) {
  return (
    <div className="bg-gradient-to-br from-dark-navy to-blue-900 rounded-2xl shadow-xl p-8 text-center text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-ice-blue opacity-10 rounded-full blur-2xl"></div>
      
      <p className="text-blue-200 text-sm uppercase tracking-widest font-semibold mb-2">Total Supporters</p>
      <div className="text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-200">
        {initialCount}
      </div>
      <p className="text-blue-100">Students have joined the movement</p>
    </div>
  );
}
