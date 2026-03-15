/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  CreditCard, 
  Home, 
  Briefcase, 
  PiggyBank, 
  Smartphone, 
  ShieldCheck, 
  Globe, 
  Phone, 
  MapPin, 
  Mail,
  Menu,
  X,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg border-b border-gray-100 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-halyk-green rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-halyk-green">HALYK <span className="text-halyk-gold">BANK</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Услуги', 'Калькулятор', 'О банке', 'Контакты'].map((item) => (
            <a key={item} href={`#${item}`} className="text-sm font-medium text-gray-600 hover:text-halyk-green transition-colors">
              {item}
            </a>
          ))}
          <button className="bg-halyk-green text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-halyk-green/90 transition-all premium-shadow">
            Интернет-банкинг
          </button>
        </div>

        <button className="md:hidden text-halyk-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {['Услуги', 'Калькулятор', 'О банке', 'Контакты'].map((item) => (
                <a key={item} href={`#${item}`} className="text-lg font-medium text-gray-800" onClick={() => setIsMobileMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <button className="bg-halyk-green text-white w-full py-4 rounded-xl font-semibold">
                Интернет-банкинг
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-halyk-dark">
              Финансовые решения <br />
              <span className="text-halyk-green">для вашего бизнеса</span> и жизни
            </h1>
            <p className="text-xl text-gray-500 mb-10 max-w-lg leading-relaxed">
              Кредиты, депозиты и банковские сервисы от Halyk Bank. Надежность, проверенная временем, технологии будущего.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-halyk-green text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform premium-shadow flex items-center justify-center gap-2">
                Получить консультацию <ArrowRight size={18} />
              </button>
              <button className="bg-white border border-gray-200 text-halyk-dark px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                Скачать чек-лист
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-halyk-green/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-halyk-gold/5 rounded-full blur-3xl -z-10" />
            
            <div className="glass-card rounded-3xl p-8 premium-shadow relative overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/banking/800/600" 
                alt="Financial Services" 
                className="rounded-2xl w-full object-cover h-[400px] transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-12 right-12 glass-card p-4 rounded-2xl shadow-lg border-white/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-halyk-green">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Статус</p>
                    <p className="text-sm font-bold">Одобрено</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const LeadMagnet = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass-card rounded-[2rem] p-8 lg:p-12 flex flex-col lg:flex-row gap-12 items-center premium-shadow">
          <div className="lg:w-1/2">
            <span className="text-halyk-green font-bold text-sm uppercase tracking-widest mb-4 block">Бесплатно</span>
            <h2 className="text-3xl font-bold mb-4 leading-tight">
              Чек-лист: 7 финансовых решений для роста бизнеса в Казахстане
            </h2>
            <p className="text-gray-500">
              Узнайте, как оптимизировать налоги, получить льготное кредитование и масштабировать свое дело.
            </p>
          </div>
          
          <div className="lg:w-1/2 w-full">
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-8 bg-green-50 rounded-2xl border border-green-100"
              >
                <div className="w-16 h-16 bg-halyk-green text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-halyk-green mb-2">Готово!</h3>
                <p className="text-gray-600">Чек-лист отправлен на вашу почту.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Ваше имя" 
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-halyk-green focus:ring-1 focus:ring-halyk-green outline-none transition-all"
                />
                <input 
                  type="tel" 
                  placeholder="Телефон" 
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-halyk-green focus:ring-1 focus:ring-halyk-green outline-none transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-halyk-green focus:ring-1 focus:ring-halyk-green outline-none transition-all"
                />
                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-halyk-green text-white py-4 rounded-xl font-bold hover:bg-halyk-green/90 transition-all disabled:opacity-50"
                >
                  {status === 'loading' ? 'Отправка...' : 'Получить чек-лист'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Calculator = () => {
  const [amount, setAmount] = useState(1000000);
  const [term, setTerm] = useState(12);
  const [rate, setRate] = useState(14.5);

  const monthlyRate = rate / 12 / 100;
  const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
  const totalPayment = monthlyPayment * term;

  return (
    <section id="Калькулятор" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Рассчитайте ваш кредит</h2>
          <p className="text-gray-500">Прозрачные условия и моментальный расчет</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold text-gray-700">Сумма кредита</label>
                <span className="text-halyk-green font-bold">{amount.toLocaleString()} ₸</span>
              </div>
              <input 
                type="range" 
                min="100000" 
                max="15000000" 
                step="100000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-halyk-green"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold text-gray-700">Срок (месяцев)</label>
                <span className="text-halyk-green font-bold">{term}</span>
              </div>
              <input 
                type="range" 
                min="6" 
                max="60" 
                step="6"
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-halyk-green"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="font-semibold text-gray-700">Процентная ставка (%)</label>
                <span className="text-halyk-green font-bold">{rate}%</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="25" 
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-halyk-green"
              />
            </div>
          </div>

          <div className="bg-halyk-dark text-white rounded-[2rem] p-10 premium-shadow">
            <h3 className="text-xl font-medium text-gray-400 mb-8">Результаты расчета</h3>
            <div className="space-y-8">
              <div>
                <p className="text-sm text-gray-400 mb-1">Ежемесячный платеж</p>
                <p className="text-4xl font-bold">{Math.round(monthlyPayment).toLocaleString()} ₸</p>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <p className="text-sm text-gray-400 mb-1">Общая сумма выплаты</p>
                <p className="text-2xl font-semibold">{Math.round(totalPayment).toLocaleString()} ₸</p>
              </div>
              <button className="w-full bg-halyk-green text-white py-4 rounded-xl font-bold hover:bg-halyk-green/90 transition-all">
                Оформить онлайн
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Smartphone />, title: 'Потребительские кредиты', desc: 'На любые цели до 7 000 000 ₸ без залога.' },
    { icon: <Home />, title: 'Ипотека', desc: 'Выгодные программы на первичное и вторичное жилье.' },
    { icon: <Briefcase />, title: 'Бизнес-кредиты', desc: 'Поддержка вашего дела на всех этапах роста.' },
    { icon: <PiggyBank />, title: 'Депозиты', desc: 'Сохраняйте и приумножайте ваши накопления.' },
    { icon: <CreditCard />, title: 'Карты', desc: 'Кэшбэк до 10% и бесплатное обслуживание.' },
    { icon: <Globe />, title: 'Переводы', desc: 'Мгновенные переводы по всему миру.' },
  ];

  return (
    <section id="Услуги" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Наши услуги</h2>
          <p className="text-gray-500">Все, что нужно для управления финансами</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-3xl premium-shadow group cursor-pointer"
            >
              <div className="w-14 h-14 bg-halyk-green/10 text-halyk-green rounded-2xl flex items-center justify-center mb-6 group-hover:bg-halyk-green group-hover:text-white transition-all duration-300">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">{service.desc}</p>
              <button className="text-halyk-green font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Подробнее <ChevronRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Advantages = () => {
  const advantages = [
    { title: 'Крупнейший банк', desc: 'Лидер финансового рынка Казахстана с многолетней историей.' },
    { title: 'Надежность', desc: 'Высокие рейтинги от международных агентств и госгарантии.' },
    { title: 'Онлайн-сервисы', desc: 'Управляйте счетами 24/7 через приложение Halyk Homebank.' },
    { title: 'Поддержка бизнеса', desc: 'Специальные условия для МСБ и крупных корпораций.' },
  ];

  return (
    <section id="О банке" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-halyk-gold font-bold text-sm uppercase tracking-widest mb-4 block">Почему мы</span>
            <h2 className="text-4xl font-bold mb-8 leading-tight">Ваш надежный партнер в мире финансов</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {advantages.map((adv, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="w-8 h-1 bg-halyk-green rounded-full mb-4" />
                  <h3 className="font-bold text-lg">{adv.title}</h3>
                  <p className="text-gray-500 text-sm">{adv.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/trust/800/800" 
              alt="Halyk Bank Office" 
              className="rounded-[3rem] premium-shadow"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-3xl shadow-2xl border-white/50">
              <p className="text-4xl font-bold text-halyk-green mb-1">100+</p>
              <p className="text-sm text-gray-500 font-medium">Лет на рынке</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contacts = () => {
  return (
    <section id="Контакты" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Свяжитесь с нами</h2>
              <p className="text-gray-500">Мы всегда готовы ответить на ваши вопросы и помочь с выбором услуг.</p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-halyk-green shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold">Адрес</p>
                  <p className="text-gray-500">пр. Аль-Фараби, 40, Алматы, Казахстан</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-halyk-green shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold">Телефон</p>
                  <p className="text-gray-500">+7 (727) 259-07-77</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-halyk-green shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-gray-500">info@halykbank.kz</p>
                </div>
              </div>
            </div>

            <div className="h-64 rounded-3xl overflow-hidden premium-shadow border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.770222384!2d76.92861!3d43.23894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836ec7f1c8f483%3A0x699430aa2111f81!2sHalyk%20Bank!5e0!3m2!1sen!2skz!4v1621234567890!5m2!1sen!2skz" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              />
            </div>
          </div>

          <div className="glass-card p-10 rounded-[2.5rem] premium-shadow">
            <h3 className="text-2xl font-bold mb-8">Оставить заявку</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Имя</label>
                  <input type="text" className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-halyk-green outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Телефон</label>
                  <input type="tel" className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-halyk-green outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Услуга</label>
                <select className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-halyk-green outline-none transition-all appearance-none">
                  <option>Потребительский кредит</option>
                  <option>Ипотека</option>
                  <option>Бизнес-кредит</option>
                  <option>Депозит</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Сообщение</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-halyk-green outline-none transition-all resize-none" />
              </div>
              <button className="w-full bg-halyk-green text-white py-4 rounded-xl font-bold hover:bg-halyk-green/90 transition-all shadow-lg shadow-halyk-green/20">
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-halyk-dark text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-halyk-green rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">H</span>
              </div>
              <span className="text-lg font-bold tracking-tight">HALYK <span className="text-halyk-gold">BANK</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Крупнейший банк Казахстана, предоставляющий полный спектр банковских услуг для частных лиц и бизнеса.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Продукты</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Кредиты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Карты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Депозиты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ипотека</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">О банке</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">История</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Карьера</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Пресс-центр</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Инвесторам</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Приложение</h4>
            <div className="flex flex-col gap-4">
              <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all">
                <Smartphone size={20} />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Download on</p>
                  <p className="text-sm font-bold">App Store</p>
                </div>
              </button>
              <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all">
                <Smartphone size={20} />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Get it on</p>
                  <p className="text-sm font-bold">Google Play</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 АО «Народный Банк Казахстана». Лицензия №1.2.47/230/38 от 3 февраля 2020 года.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Конфиденциальность</a>
            <a href="#" className="hover:text-white">Безопасность</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-halyk-green selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <LeadMagnet />
        <Services />
        <Calculator />
        <Advantages />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
