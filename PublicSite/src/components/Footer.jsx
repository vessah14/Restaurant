import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'
import LanguageSwitcher from './LanguageSwitcher'

const adminUrl = import.meta.env.VITE_ADMIN_URL

export default function Footer () {
  const { t } = useLanguage()
  return (
    <>
      <footer className='bg-gray-900 mt-15  '>
        <div className='mx-auto flex w-full max-w-7xl flex-col items-center justify-center p-4 sm:p-6'>
          <div className='grid w-full min-w-0 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16'>
            <div className='w-full min-w-0'>
              <div>
                <Link to='/About'>
                  {/* Logo */}
                  <div className='flex flex-col justify-center shrink-0 text-white'>
                    <h1 className="text-xl tracking-[0.12em] font-bold font-['Playfair_Display'] sm:text-2xl sm:tracking-[0.2em]">
                      Resto
                    </h1>

                    <span
                      className='text-xs font-semibold tracking-[4px] uppercase text-white'
                      style={{ color: '#C4A060' }}
                    >
                      {t.nav.restaurant}
                    </span>
                  </div>
                </Link>

                <p className='mt-2 max-w-sm text-white'>
                  {t.footer.descendant}
                </p>

              </div>
            </div>

            <div className='w-full min-w-0'>
              <div className=' text-white grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                <div className='flex flex-col space-y-2'>
                  <h3 className=' uppercase font-semibold text-[#C4A060] '>
                    {t.footer.navigation}
                  </h3>
                  <div className='flex flex-col space-y-2'>
                    <Link to='/' className='block mt-2 text-sm hover:underline'>
                      {t.nav.accueil}
                    </Link>
                    <Link
                      to='/About'
                      className='block mt-2 text-sm   hover:underline'
                    >
                      {t.footer.notreHistoire}
                    </Link>
                    <Link
                      to='/Carte'
                      className='block mt-2 text-sm  hover:underline'
                    >
                      {t.footer.laCarte}
                    </Link>
                    <Link
                      to='/Galerie'
                      className='block mt-2 text-sm  hover:underline'
                    >
                      {t.footer.galerie}
                    </Link>
                    <Link
                      to='/FAQ'
                      className='block mt-2 text-sm  hover:underline'
                    >
                      {t.footer.faq}
                    </Link>
                    <Link
                      to='/Contact'
                      className='block mt-2 text-sm  hover:underline'
                    >
                      {t.footer.contact}
                    </Link>
                    {adminUrl && (
                      <a
                        href={adminUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='block mt-2 text-sm hover:underline hover:text-[#C4A060] transition-colors'
                      >
                        Administration
                      </a>
                    )}
                  </div>
                </div>

                <div className='flex flex-col space-y-2'>
                  <h3 className=' uppercase font-semibold text-[#C4A060]'>
                    {t.footer.information}
                  </h3>
                  <span className='block mt-2 text-sm  hover:underline'>
                    123, rue de l&apos;Exemple
                  </span>
                  <span className='block mt-2 text-sm  hover:underline'>
                    Douala, Cameroun
                  </span>

                  <a
                    href='tel:+237600000000'
                    className='block mt-2 text-sm hover:underline hover:text-[#C4A060] transition-colors'
                  >
                    +237 600 00 00 00
                  </a>
                  <span className='block mt-2 text-sm  hover:underline'>
                    contact@resto.example
                  </span>
                  <span className='block mt-2 text-sm hover:underline'>
                    {t.footer.horairesDetail}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <hr className='my-6 h-px w-full border-0 bg-gray-200' />

          <div className='flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <LanguageSwitcher dark />

            <span className=' text-gray-500 text-sm '>
              © 2025 Resto. {t.footer.droits}
            </span>
          </div>

          <p className='mt-6 w-full text-center text-sm text-gray-400'>
            {t.footer.demo}
          </p>
        </div>
      </footer>
    </>
  )
}
