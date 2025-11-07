export default function FooterCustomer() {
    return (
        <footer className="bg-gradient-to-t from-gray-100 to-white pt-12 pb-6 text-gray-700">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
                {/* Brand */}
                <div>
                    <div className="flex items-center gap-2">
                        <svg
                            fill="none"
                            height="32"
                            viewBox="0 0 32 32"
                            width="32"
                        >
                            <path
                                clipRule="evenodd"
                                d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            />
                        </svg>
                        <p className="text-lg font-bold text-amber-600">
                            SEWAIPHONEAJA
                        </p>
                    </div>
                    <p className="mt-3 max-w-sm text-sm text-gray-600">
                        Sewa iPhone harian, mingguan, atau bulanan di area
                        Bekasi. Praktis, cepat, dan semua unit dalam kondisi
                        prima.
                    </p>
                </div>

                {/* Menu */}
                <div>
                    <h4 className="mb-3 font-semibold text-gray-800">Menu</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a
                                href="#"
                                className="transition hover:text-amber-600"
                            >
                                Beranda
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="transition hover:text-amber-600"
                            >
                                Daftar Unit
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="transition hover:text-amber-600"
                            >
                                Testimoni
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="transition hover:text-amber-600"
                            >
                                Kontak Kami
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Kontak */}
                <div>
                    <h4 className="mb-3 font-semibold text-gray-800">Kontak</h4>
                    <ul className="space-y-2 text-sm">
                        <li>📍 Bekasi, Jawa Barat</li>
                        <li>📞 +62 812-3456-7890</li>
                        <li>✉️ sewaiphoneaja@gmail.com</li>
                    </ul>
                </div>

                {/* Sosial Media */}
                <div>
                    <h4 className="mb-3 font-semibold text-gray-800">
                        Ikuti Kami
                    </h4>
                    <div className="flex gap-3">
                        <a
                            href="#"
                            className="rounded-full bg-amber-500 p-2 text-white transition hover:bg-amber-600"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                            >
                                <path d="M22.675 0h-21.35C.597 0 0 .6 0 1.342v21.316C0 23.4.597 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.662-4.788 1.325 0 2.463.1 2.794.142v3.24l-1.918.001c-1.504 0-1.795.716-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.4 24 22.658V1.342C24 .6 23.403 0 22.675 0z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="rounded-full bg-amber-500 p-2 text-white transition hover:bg-amber-600"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                            >
                                <path d="M23.953 4.57a10.003 10.003 0 01-2.825.775A4.932 4.932 0 0023.337 3.1a9.865 9.865 0 01-3.127 1.184 4.924 4.924 0 00-8.388 4.482 13.978 13.978 0 01-10.15-5.15 4.822 4.822 0 001.523 6.574A4.903 4.903 0 012.8 9.71v.062a4.924 4.924 0 003.946 4.827 4.996 4.996 0 01-2.212.083 4.937 4.937 0 004.604 3.417 9.867 9.867 0 01-6.102 2.104A10.13 10.13 0 010 20.408a13.933 13.933 0 007.557 2.212c9.054 0 14.002-7.496 14.002-13.986 0-.213 0-.425-.015-.636A9.935 9.935 0 0024 4.59z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="rounded-full bg-amber-500 p-2 text-white transition hover:bg-amber-600"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                            >
                                <path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.396 3.21 8.065 7.387 8.866v-6.27H7.9v-2.596h2.527V9.64c0-2.503 1.492-3.889 3.777-3.889 1.095 0 2.238.196 2.238.196v2.463h-1.26c-1.243 0-1.63.771-1.63 1.562v1.877h2.773l-.443 2.596h-2.33v6.27c4.177-.801 7.388-4.47 7.388-8.866 0-5.5-4.46-9.96-9.96-9.96z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-10 border-t border-gray-300 pt-6 text-center text-sm text-gray-500">
                <p>
                    © {new Date().getFullYear()}{' '}
                    <span className="font-semibold text-gray-700">
                        sewaiphoneaja.bekasi
                    </span>{' '}
                    — All rights reserved.
                </p>
                <p className="mt-1 text-xs">Made with ❤️ in Bekasi</p>
            </div>
        </footer>
    );
}
