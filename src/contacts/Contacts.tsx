import contactsImage from '../assets/contacts-page-image.jpg'
import './contacts.scss'

const socialLinks = [
    { name: 'Телеграм', action: 'Написать', url: 'https://t.me/almazvideo' },
    { name: 'Ватсап', action: 'Написать', url: 'https://wa.me/79377778796' },
    { name: 'MAX', action: 'Открыть', url: 'https://max.ru' },
    { name: 'ВКонтакте', action: 'Открыть', url: 'https://vk.com/almazgim' },
    { name: 'Инстаграм', action: 'Открыть', url: 'https://www.instagram.com/almazgimadiev?igsh=MXdjNTc0ejVyb252eA==' },
]

function Contacts() {
    return (
        <main className="contacts page-shell">
            <section className="contacts__card">
                <div className="contacts__content">
                    <span className="eyebrow">Контакты</span>
                    <h1>Давайте обсудим вашу съёмку</h1>
                    <p>
                        Пришлите дату и продолжительность съёмки, тип события —
                        и я отправлю актуальный прайс.
                    </p>
                    <div className="contacts__phone">
                        <span>Телефон для связи</span>
                        <a href="tel:+79377778796">+7 (937) 777-87-96</a>
                    </div>
                </div>
                <div className="contacts__photo">
                    <div className="contacts__photo-frame">
                        <img src={contactsImage} alt="Видеограф Алмаз Гимадиев" />
                    </div>
                    <span>Сохраняя неповторимое</span>
                </div>
                <div className="contacts__links">
                    {socialLinks.map((link) => (
                        <a
                            className="contacts__link"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            key={link.name}
                        >
                            <span>{link.name}</span>
                            <span className="contacts__link-action">
                                {link.action}
                                <svg viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M6 14 14 6M7 6h7v7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                                </svg>
                            </span>
                        </a>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Contacts
