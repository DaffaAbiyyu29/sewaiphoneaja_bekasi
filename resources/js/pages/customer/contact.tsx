'use client';
import Footer from '@/components/customer/footer';
import Header from '@/components/customer/header';
import {
    Button,
    Card,
    CardBody,
    Divider,
    Input,
    Textarea,
} from '@heroui/react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
    return (
        <>
            <Header />

            <section className="bg-gray-50 py-16 text-gray-800">
                <div className="mx-auto max-w-5xl px-6">
                    {/* Header Section */}
                    <div className="mb-12 text-center">
                        <h1 className="mb-2 text-4xl font-bold text-amber-600">
                            Hubungi Kami
                        </h1>
                        <p className="text-lg text-gray-600">
                            Ada pertanyaan atau butuh bantuan? Tim kami siap
                            bantu.
                        </p>
                    </div>

                    {/* Info Cards */}
                    <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <Card
                            shadow="sm"
                            className="transition-all hover:shadow-lg"
                        >
                            <CardBody className="flex flex-col items-center gap-3">
                                <Phone className="h-8 w-8 text-amber-500" />
                                <h3 className="text-lg font-semibold">
                                    Telepon
                                </h3>
                                <p className="text-gray-600">
                                    +62 812-3456-7890
                                </p>
                            </CardBody>
                        </Card>
                        <Card
                            shadow="sm"
                            className="transition-all hover:shadow-lg"
                        >
                            <CardBody className="flex flex-col items-center gap-3">
                                <Mail className="h-8 w-8 text-amber-500" />
                                <h3 className="text-lg font-semibold">Email</h3>
                                <p className="text-gray-600">
                                    info@sewaiphoneaja.id
                                </p>
                            </CardBody>
                        </Card>
                        <Card
                            shadow="sm"
                            className="transition-all hover:shadow-lg"
                        >
                            <CardBody className="flex flex-col items-center gap-3">
                                <MapPin className="h-8 w-8 text-amber-500" />
                                <h3 className="text-lg font-semibold">
                                    Alamat
                                </h3>
                                <p className="text-center text-gray-600">
                                    Bekasi, Jawa Barat
                                </p>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Divider */}
                    <Divider className="my-8" />

                    {/* Contact Form */}
                    <div className="rounded-2xl bg-white p-8 shadow-lg">
                        <h2 className="mb-6 text-center text-2xl font-semibold text-amber-600">
                            Kirim Pesan Langsung
                        </h2>
                        <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <Input
                                label="Nama Lengkap"
                                placeholder="Masukkan nama kamu"
                            />
                            <Input
                                label="Email"
                                placeholder="Masukkan email aktif"
                            />
                            <Input
                                label="Nomor Telepon"
                                placeholder="Masukkan nomor WhatsApp"
                            />
                            <Input
                                label="Subjek"
                                placeholder="Judul pesan kamu"
                            />
                            <div className="md:col-span-2">
                                <Textarea
                                    label="Pesan"
                                    placeholder="Tulis pesan kamu di sini..."
                                    minRows={4}
                                />
                            </div>
                            <div className="mt-4 flex justify-center md:col-span-2">
                                <Button
                                    color="warning"
                                    className="px-8 py-2 font-semibold text-white"
                                >
                                    Kirim Pesan
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Divider */}
                    <Divider className="my-12" />

                    {/* Map Section */}
                    <div className="overflow-hidden rounded-2xl shadow-lg">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0837630099647!2d106.98006187499002!3d-6.252498661256259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6992ad7e1f00a3%3A0xa6a8aeb4f54b9cdd!2sBekasi!5e0!3m2!1sen!2sid!4v1696784421971!5m2!1sen!2sid"
                            width="100%"
                            height="350"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
