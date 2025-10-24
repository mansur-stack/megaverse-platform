import './styles/globals.css'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'Megaverse',
  description: 'Megaverse — Super Ecosystem Platform'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">
        <div className="mega-gradient/50 absolute inset-0 -z-10 opacity-20"></div>
        <Navbar />
        <main className="px-6 py-8 max-w-6xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
