import { Link } from "@inertiajs/react";

export default function Logo() {
    return (
        <Link href={"/"}>
            <div className="flex flex-row items-center">
                <span className="logo me-3">S.I.T</span>
                <span className="border-s-2 border-brand ps-3 md:py-2 text-sm text-white/80">
                    Syrian Information Technology
                </span>
            </div>
        </Link>
    );
}
