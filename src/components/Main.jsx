import CatCard from './catcard';
import Promo from './promo';

const cats = [
  { name: 'Siamese', image: 'https://placekitten.com/200/200', price: 1200 },
  { name: 'Perser', image: 'https://placekitten.com/201/200', price: 1500 },
  { name: 'Maine Coon', image: 'https://placekitten.com/202/200', price: 1800 },
  { name: 'Bengal', image: 'https://placekitten.com/203/200', price: 2000 }
];

export default function Main() {
  return (
    <main>
      <Promo />
      <div className="cat-grid">
        {cats.map(cat => (
          <CatCard key={cat.name} {...cat} />
        ))}
      </div>
    </main>
  );
}
