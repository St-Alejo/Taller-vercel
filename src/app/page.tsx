export default function Home() {
  return (
    <div className="min-h-screen grid place-items-center bg-gray-100">
      <section className="w-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        <header className="p-5">
          <h1 className="text-xl font-bold text-gray-800">Appearance</h1>
          <p className="text-gray-400">Set or customize your preferences for the system</p>
        </header>

        <hr className="border-gray-200" />

        
        <article className="flex justify-between items-center p-5">
          <div>
            <h2 className="font-bold text-gray-800">Language</h2>
            <p className="text-gray-400">Select the language of the platform</p>
          </div>
          <aside className="flex items-center justify-between border rounded-2xl px-4 py-2 w-40">
            <span className="text-gray-600">English</span>
            <svg
              className="h-4 w-4 text-gray-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </aside>
        </article>

        <hr className="border-gray-200" />

        <section className="p-5">
          <h2 className="font-bold text-gray-800">Interface theme</h2>
          <p className="text-gray-400 mb-3">Customize your application appearance</p>
          <div className="flex justify-center gap-14">
            
            
            <figure className="flex flex-col items-center w-28">
              <div className="relative w-20 h-20 rounded-xl border-2 border-purple-400 bg-gradient-to-tr from-purple-200 to-blue-200 shadow flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute top-2 right-2 h-5 w-5 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <figcaption className="text-purple-500 mt-2">Auto</figcaption>
            </figure>

            
            <figure className="flex flex-col items-center w-28">
              <div className="relative w-20 h-20 rounded-xl border-2 border-purple-400 bg-white shadow flex items-center justify-center">
                <div className="absolute top-2 right-2 w-4 h-4 bg-yellow-300 rounded-full"></div>
              </div>
              <figcaption className="text-gray-600 mt-2">Light</figcaption>
            </figure>

            
            <figure className="flex flex-col items-center w-28">
              <div className="relative w-20 h-20 rounded-lg border bg-gray-800 flex items-center justify-center">
                <div className="absolute top-2 left-2 w-4 h-4 bg-gray-200 rounded-full"></div>
              </div>
              <figcaption className="text-gray-600 mt-2">Dark</figcaption>
            </figure>
          </div>
        </section>

        <hr className="border-gray-200" />

        
        <section className="p-5 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-gray-800">Accent color</h2>
            <p className="text-gray-400 mb-3">Pick your platform&apos;s main color</p>
          </div>
          <nav className="flex gap-3">
            <span className="w-6 h-6 bg-pink-300 rounded-full"></span>
            <span className="w-6 h-6 bg-yellow-300 rounded-full"></span>
            <span className="w-6 h-6 bg-green-300 rounded-full"></span>
            <span className="w-6 h-6 bg-blue-300 rounded-full"></span>
            <span className="w-6 h-6 bg-purple-300 rounded-full"></span>
          </nav>
        </section>

        <hr className="border-gray-200" />

        
        <section>
          {[
            { label: "Reduce motion", active: true },
            { label: "Auto play", active: true },
            { label: "High quality photo", active: false },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between items-center px-5 py-3">
                <p className="text-gray-800">{item.label}</p>
                <div
                  className={`w-11 h-6 rounded-full flex items-center p-1 ${
                    item.active ? "bg-purple-400" : "bg-gray-200"
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      item.active ? "translate-x-5" : ""
                    }`}
                  ></div>
                </div>
              </div>
              {i < 2 && <hr className="border-gray-200 mx-4" />}
            </div>
          ))}
        </section>

        <hr className="border-gray-200" />

          
        <footer className="flex justify-between items-center p-5">
          <button className="text-gray-500">Reset to default</button>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl border border-gray-300 text-gray-600">
              Cancel
            </button>
            <button className="px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-400 to-purple-600 text-white">
              Save Preferences
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
