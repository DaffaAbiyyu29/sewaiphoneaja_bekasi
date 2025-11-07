import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarMenu,
    NavbarMenuItem,
    NavbarMenuToggle,
} from '@heroui/react';
import { Link, usePage } from '@inertiajs/react';
import React from 'react';

export const AcmeLogo = () => (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
        <path
            clipRule="evenodd"
            d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </svg>
);

export default function HeaderCustomer() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const { url } = usePage(); // dapetin URL aktif
    const path = url.split('?')[0]; // bersihin query string biar aman

    const menuItems = [
        { name: 'Beranda', href: '/' },
        { name: 'Daftar Unit', href: '/unit' },
        { name: 'Testimoni', href: '/testimoni' },
        { name: 'Kontak Kami', href: '/contact' },
    ];

    return (
        <Navbar
            isBordered
            position="sticky"
            className="bg-white/90 shadow-md backdrop-blur-md"
            onMenuOpenChange={setIsMenuOpen}
        >
            <NavbarContent>
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    className="text-black sm:hidden"
                />
                <NavbarBrand className="text-black">
                    <AcmeLogo />
                    <p className="ml-2 font-bold text-amber-600">
                        SEWAIPHONEAJA
                    </p>
                </NavbarBrand>
            </NavbarContent>

            {/* Menu Desktop */}
            <NavbarContent className="hidden gap-3 sm:flex" justify="center">
                {menuItems.map(({ name, href }) => {
                    const isActive = path === href;
                    return (
                        <NavbarItem key={name}>
                            <Link
                                href={href}
                                className={`rounded-lg px-4 py-2 font-bold transition-all duration-200 ${
                                    isActive
                                        ? 'bg-amber-500 text-white hover:bg-amber-500 hover:text-gray-900'
                                        : 'bg-transparent text-gray-700 hover:bg-amber-100 hover:text-amber-900'
                                }`}
                            >
                                {name}
                            </Link>
                        </NavbarItem>
                    );
                })}
            </NavbarContent>

            {/* Menu Mobile */}
            <NavbarMenu className="bg-white/95 backdrop-blur-md">
                {menuItems.map(({ name, href }) => {
                    const isActive = path === href;
                    return (
                        <NavbarMenuItem key={name}>
                            <Link
                                href={href}
                                className={`block w-full rounded-lg px-4 py-3 text-center font-bold transition-all duration-200 ${
                                    isActive
                                        ? 'bg-amber-500 text-white hover:bg-amber-500 hover:text-amber-200'
                                        : 'bg-gray-200/90 text-gray-800 hover:bg-amber-100 hover:text-amber-600'
                                }`}
                            >
                                {name}
                            </Link>
                        </NavbarMenuItem>
                    );
                })}
            </NavbarMenu>
        </Navbar>
    );
}
