export default function Footer() {
  return (
    <footer className="w-full border-t border-current/10
      px-4 py-4 text-center text-xs opacity-70">

      <p>
        © {new Date().getFullYear()} Task Management System.
        All rights reserved.
      </p>

      <p className="mt-1">
        Designed & Developed by Areeba Qamar
      </p>

    </footer>
  )
}