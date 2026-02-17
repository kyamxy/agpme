'use client'

import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "./theme-provider"
import { Button } from "./ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed top-4 right-4 z-50 bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-gray-700" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-gray-300" />
          <span className="sr-only">Changer le thème</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className="hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Sun className="mr-2 h-4 w-4 text-gray-700 dark:text-gray-300" />
          <span className="text-gray-900 dark:text-gray-100">Clair</span>
          {theme === "light" && (
            <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className="hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Moon className="mr-2 h-4 w-4 text-gray-700 dark:text-gray-300" />
          <span className="text-gray-900 dark:text-gray-100">Sombre</span>
          {theme === "dark" && (
            <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className="hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Monitor className="mr-2 h-4 w-4 text-gray-700 dark:text-gray-300" />
          <span className="text-gray-900 dark:text-gray-100">Système</span>
          {theme === "system" && (
            <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}