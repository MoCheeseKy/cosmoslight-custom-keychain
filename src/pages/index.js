import Image from 'next/image';
import { Patrick_Hand, Nunito_Sans } from 'next/font/google';
import { FaWhatsapp, FaInstagram, FaCheckCircle } from 'react-icons/fa';
import { BsFillGiftFill, BsPaletteFill, BsCameraFill } from 'react-icons/bs';
import { motion } from 'framer-motion';

const patrickHand = Patrick_Hand({ subsets: ['latin'], weight: '400' });
const nunitoSans = Nunito_Sans({ subsets: ['latin'], weight: ['400', '700'] });

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

function FeatureCard({ icon, title, children }) {
  return (
    <motion.div
      variants={itemVariants}
      className='flex flex-col items-center p-4 text-center transition-transform duration-300 transform bg-white shadow-lg rounded-xl hover:scale-105'
    >
      <div className='p-3 mb-3 text-2xl text-white bg-pink-400 rounded-full'>
        {icon}
      </div>
      <h3 className={`text-lg font-bold ${patrickHand.className}`}>{title}</h3>
      <p className='text-sm text-gray-600'>{children}</p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <main
      className={`relative min-h-screen ${nunitoSans.className} text-gray-800 overflow-x-hidden`}
    >
      {/* Latar Belakang Gradien Halus */}
      <div className='absolute inset-0 -z-20 bg-gradient-to-br from-[#fff4f0] to-[#ffe9e3]'></div>

      {/* Hero Section - Kesan Pertama yang Kuat */}
      <section className='px-6 py-16 text-center'>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1
            className={`text-4xl md:text-5xl font-bold text-gray-800 leading-tight ${patrickHand.className}`}
          >
            Ubah Momen Spesial Jadi Gantungan Kunci
            <motion.span
              animate={{ rotate: [0, 20, -15, 10, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            >
              ✨
            </motion.span>
          </h1>
          <p className='max-w-xl mx-auto mt-4 text-base text-gray-600 md:text-lg'>
            Setiap gantungan kunci akrilik saya digambar{' '}
            <b>sepenuhnya dengan tangan</b>. Bukan sekadar produk, tapi sebuah
            karya seni personal untuk kado, kenang-kenangan, atau koleksi
            pribadimu. 🫶🏻
          </p>
        </motion.div>
      </section>

      {/* Galeri Interaktif - Pamerkan Karyamu */}
      <section className='py-10'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`text-3xl text-center mb-6 font-bold ${patrickHand.className}`}
          >
            Hasil Karya Saya
          </h2>
          <div className='flex gap-4 px-6 pb-6 overflow-x-auto hide-scrollbar cursor-grab lg:px-32'>
            {[1, 2, 3, 4, 5, 6].map(
              (
                i // Tambah lebih banyak gambar untuk digeser
              ) => (
                <motion.div
                  key={i}
                  className='flex-shrink-0 w-64 overflow-hidden transition-transform duration-300 transform rounded-md shadow-sm h-80 hover:scale-105'
                  whileHover={{ rotate: Math.random() > 0.5 ? 2 : -2 }} // Efek putaran acak saat hover
                >
                  <Image
                    src={`/gallery/gantungan${i}.jpg`}
                    alt={`Contoh gantungan kunci custom ${i}`}
                    width={300}
                    height={400}
                    className='object-cover w-full h-full bg-white'
                  />
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      </section>

      {/* Keunggulan Produk (Why Choose Us) - Membangun Kepercayaan */}
      <section className='px-6 py-16 bg-white/70 backdrop-blur-sm'>
        <motion.div
          className='max-w-4xl mx-auto'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <h2
            className={`text-3xl text-center mb-8 font-bold ${patrickHand.className}`}
          >
            Kenapa Gantungan Kunci Kami Spesial?
          </h2>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
            <FeatureCard icon={<BsPaletteFill />} title='100% Handmade'>
              Setiap goresan digambar dengan teliti, menghasilkan karya yang
              unik dan personal.
            </FeatureCard>
            <FeatureCard icon={<BsFillGiftFill />} title='Hadiah Sempurna'>
              Desain custom yang cocok untuk ulang tahun, wisuda, atau hari
              spesial lainnya.
            </FeatureCard>
            <FeatureCard icon={<FaCheckCircle />} title='Kualitas Terjamin'>
              Slot terbatas (hanya 5 per batch) agar setiap pesanan mendapat
              perhatian maksimal.
            </FeatureCard>
          </div>
        </motion.div>
      </section>

      {/* Cara Pesan (How to Order) - Memudahkan Pelanggan */}
      <section className='px-6 py-16'>
        <motion.div
          className='max-w-2xl mx-auto'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <h2
            className={`text-3xl text-center mb-8 font-bold ${patrickHand.className}`}
          >
            Cara Pemesanan Super Gampang!
          </h2>
          <ol className='space-y-4'>
            <motion.li
              variants={itemVariants}
              className='flex items-center gap-4'
            >
              <div className='flex items-center justify-center h-10 text-xl font-bold text-white bg-green-500 rounded-full min-w-10'>
                1
              </div>
              <p>
                Hubungi saya via <b>WhatsApp</b> untuk diskusi konsep dan kirim
                foto referensi (rasio 1:1 ya!).
              </p>
            </motion.li>
            <motion.li
              variants={itemVariants}
              className='flex items-center gap-4'
            >
              <div className='flex items-center justify-center h-10 text-xl font-bold text-white bg-yellow-500 rounded-full min-w-10'>
                2
              </div>
              <p>
                Saya akan mulai proses gambar (estimasi 1-5 hari). Kamu dapat{' '}
                <b>1x revisi gratis</b> jika perlu.
              </p>
            </motion.li>
            <motion.li
              variants={itemVariants}
              className='flex items-center gap-4'
            >
              <div className='flex items-center justify-center h-10 text-xl font-bold text-white bg-pink-500 rounded-full min-w-10'>
                3
              </div>
              <p>
                Setelah desain final, gantungan kunci siap dikirim ke rumahmu!
              </p>
            </motion.li>
          </ol>
        </motion.div>
      </section>

      {/* CTA (Call to Action) - Ajak Bertindak! */}
      <section className='px-6 py-12 text-center bg-white/70 backdrop-blur-sm'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={`text-3xl mb-2 font-bold ${patrickHand.className}`}>
            Siap Punya Gantungan Unikmu?
          </h2>
          <p className='mb-6 text-gray-600'>
            Slot terbatas loh, jangan sampai kehabisan!
          </p>
          <div className='flex flex-col items-center gap-4 md:flex-row md:justify-center'>
            <motion.button
              onClick={() =>
                window.open(
                  'https://wa.me/6285722358947',
                  '_blank',
                  'noopener,noreferrer'
                )
              }
              className='flex items-center justify-center w-full gap-3 px-8 py-4 text-lg font-bold text-white transition-all transform bg-green-500 rounded-full shadow-lg md:w-auto hover:bg-green-600 hover:scale-105'
              whileHover={{ scale: 1.05 }}
            >
              <FaWhatsapp /> Pesan Sekarang
            </motion.button>
            <motion.button
              onClick={() =>
                window.open(
                  'https://instagram.com/_cosmoslight',
                  '_blank',
                  'noopener,noreferrer'
                )
              }
              className='flex items-center justify-center w-full gap-3 px-8 py-4 text-lg font-bold text-gray-800 transition-all transform bg-white rounded-full shadow-lg md:w-auto hover:bg-gray-100 hover:scale-105'
              whileHover={{ scale: 1.05 }}
            >
              <FaInstagram /> Cek Instagram
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className='py-6 text-sm text-center text-gray-500'>
        <p>
          &copy; {new Date().getFullYear()} Gantungan Kunci Custom. Dibuat
          dengan ❤️.
        </p>
      </footer>
    </main>
  );
}
