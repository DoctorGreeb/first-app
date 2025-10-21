import Button from './Button';
export default function Hero() {
  return (
    <section className="Hero">
    <p>Тариф "Мой онлайн" предоставляет вам возможность получить 1гб интернет-трафика за месяц без стопа и без регистрации на сайте мобильного оператора.</p>
     
    
    <img src="/img/hero.png" alt="hero" className="hero"/>
    <p>Акция продолжается до конца сентября 2025</p>
    <h1>Это ваша выгода!</h1>
    <Button/>
    </section>
  );
}