'use client';
import Footer from '@/components/customer/footer';
import Header from '@/components/customer/header';
import {
    Avatar,
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Divider,
    Image,
} from '@heroui/react';

export default function LandingPage() {
    return (
        <>
            {/* ✅ Header */}
            <Header />

            {/* ✅ Hero Section */}
            <section
                className="relative w-full bg-cover bg-center text-white"
                style={{ backgroundImage: "url('/images/iphones.jpg')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
                <div className="relative z-10 flex flex-col-reverse items-center justify-center px-6 py-16 md:h-[500px] md:flex-row md:justify-between">
                    <div className="container mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-10 md:flex-row md:gap-20">
                        <div className="flex flex-col items-center space-y-5 text-center md:w-1/2 md:items-start md:text-left">
                            <h1 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl">
                                <span className="text-amber-400">
                                    sewaiphoneaja.bekasi
                                </span>
                            </h1>
                            <p className="max-w-md text-base leading-relaxed text-gray-200 sm:text-lg">
                                Solusi praktis punya iPhone tanpa harus beli.
                                Nyobain dulu, ngonten, atau keperluan kerja?
                                Sewa harian, mingguan, sampai bulanan.
                            </p>
                            <Button
                                color="warning"
                                className="mt-2 font-semibold text-black"
                                radius="full"
                                size="lg"
                            >
                                Sewa Sekarang
                            </Button>
                        </div>

                        <div className="mb-8 flex justify-center md:mb-0 md:w-1/2 md:justify-end">
                            <Image
                                alt="iPhone Display"
                                src="/images/iphone14.png"
                                width={340}
                                height={340}
                                className="rounded-3xl shadow-2xl transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ✅ Daftar Unit */}
            <section className="mx-auto max-w-6xl px-6 py-20">
                <h2 className="text-center text-3xl font-bold text-gray-900">
                    Pilihan iPhone Populer
                </h2>
                <p className="mt-2 text-center text-gray-500">
                    Semua unit terawat, bergaransi, dan siap pakai.
                </p>
                <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        {
                            title: 'iPhone 13',
                            subtitle: 'Mulai dari Rp150.000/hari',
                            img: '/images/iphone14.png',
                        },
                        {
                            title: 'iPhone 14',
                            subtitle: 'Mulai dari Rp180.000/hari',
                            img: '/images/iphone14.png',
                        },
                        {
                            title: 'iPhone 15 Pro Max',
                            subtitle: 'Mulai dari Rp250.000/hari',
                            img: '/images/iphone14.png',
                        },
                    ].map((card, i) => (
                        <Card
                            key={i}
                            shadow="sm"
                            isPressable
                            className="transition-transform duration-300 hover:scale-[1.02]"
                        >
                            <CardHeader className="flex justify-center">
                                <Image
                                    alt={card.title}
                                    src={card.img}
                                    width={250}
                                    height={250}
                                    className="rounded-xl"
                                />
                            </CardHeader>
                            <CardBody className="text-center">
                                <h4 className="text-lg font-semibold text-gray-900">
                                    {card.title}
                                </h4>
                                <p className="text-sm text-gray-500">
                                    {card.subtitle}
                                </p>
                            </CardBody>
                            <CardFooter className="flex justify-center">
                                <Button
                                    color="warning"
                                    className="font-semibold text-black"
                                >
                                    Sewa Sekarang
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Button
                        color="warning"
                        variant="flat"
                        className="font-semibold text-amber-700"
                    >
                        Lihat Semua Unit
                    </Button>
                </div>
            </section>

            {/* ✅ Testimoni */}
            <section className="bg-amber-50 py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="text-center text-3xl font-bold text-gray-900">
                        Apa Kata Mereka
                    </h2>
                    <p className="mt-2 text-center text-gray-500">
                        Review jujur dari pelanggan kami.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                name: 'Dina',
                                img: '/images/avatar1.png',
                                text: 'iPhone nya mulus banget, baterai awet. Admin fast respon juga!',
                            },
                            {
                                name: 'Rizky',
                                img: '/images/avatar2.png',
                                text: 'Sewa seminggu buat konten TikTok, worth it banget. Next sewa lagi!',
                            },
                            {
                                name: 'Arman',
                                img: '/images/avatar3.png',
                                text: 'Layanan antar jemput Bekasi cepet, hp-nya masih kayak baru.',
                            },
                        ].map((t, i) => (
                            <Card
                                key={i}
                                shadow="sm"
                                className="bg-white/90 p-6 backdrop-blur-sm"
                            >
                                <CardBody>
                                    <div className="flex items-center gap-4">
                                        <Avatar
                                            src={t.img}
                                            size="lg"
                                            radius="full"
                                        />
                                        <div>
                                            <h4 className="font-semibold text-gray-900">
                                                {t.name}
                                            </h4>
                                            <p className="text-sm text-gray-500">
                                                Customer
                                            </p>
                                        </div>
                                    </div>
                                    <Divider className="my-4" />
                                    <p className="text-gray-700">{t.text}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* ✅ CTA Section */}
            <section className="bg-black py-20 text-center text-white">
                <h2 className="text-3xl font-bold">
                    Siap Nyobain iPhone Tanpa Beli?
                </h2>
                <p className="mt-3 text-gray-300">
                    Mulai dari harian, mingguan, sampai bulanan. Praktis & aman.
                </p>
                <Button
                    color="warning"
                    className="mt-6 font-semibold text-black"
                    radius="full"
                    size="lg"
                >
                    Sewa Sekarang
                </Button>
            </section>

            {/* ✅ Footer */}
            <Footer />
        </>
    );
}
