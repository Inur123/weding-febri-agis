import { Head } from '@inertiajs/react';

export default function InvitationNotFound() {
    return (
        <>
            <Head title="Undangan tidak ditemukan" />
            <main className="flex min-h-screen items-center justify-center bg-[#faf5ee] px-5 py-12 text-[#38241f]">
                <section className="w-full max-w-md rounded-2xl border border-[#d7bfa6] bg-[#fffdf9] px-7 py-10 shadow-[0_18px_50px_rgba(82,13,23,0.08)] sm:px-10">
                    <div className="mb-8 h-1 w-12 rounded-full bg-[#6f1622]" />
                    <p className="text-xs font-semibold tracking-[0.25em] text-[#6f1622] uppercase">
                        Undangan pernikahan
                    </p>
                    <p
                        className="mt-5 font-serif text-6xl leading-none text-[#6f1622]"
                        aria-hidden="true"
                    >
                        404
                    </p>
                    <h1 className="mt-5 font-serif text-2xl font-semibold">
                        Undangan tidak ditemukan
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-[#745a50]">
                        Nama pada tautan ini tidak terdaftar. Periksa kembali
                        tautan yang dibagikan pengundang atau minta tautan yang
                        benar.
                    </p>
                </section>
            </main>
        </>
    );
}
