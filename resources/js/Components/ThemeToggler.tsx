import { useTheme } from "@/Context/ThemeProvider";
import Grid from "./Grid";

export default function ThemeToggler() {
    const { theme, toggleTheme } = useTheme();

    return (
        <Grid>
            <button
                onClick={toggleTheme}
                className="grid-flow-col rounded-full dark:bg-zinc-800 bg-zinc-500 p-0.5 focus:outline-none">
                <span className={`text-xs px-3 py-1.5 rounded-full tr tr__500
                    ${theme === 'dark' ? 'dark:bg-brand text-white' : 'text-zinc-200 bg-transparent'}`}>
                    Dark
                </span>
                <span className={`text-xs px-3 py-1.5 rounded-full tr tr__500
                    ${theme === 'light' ? 'bg-white text-black' : 'text-zinc-400 bg-transparent'}`}>
                    Light
                </span>
            </button>
        </Grid>
    );
}
