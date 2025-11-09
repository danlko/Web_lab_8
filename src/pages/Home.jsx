import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';

import campImg from '../assets/campus.jpg';
import conImg from '../assets/converse.jpg';
import tigerImg from '../assets/tiger.jpg';

import PrimaryButton from '../components/PrimaryButton';


function Home() {
  return (
    <main className="flex-grow-1">
      <HeroBanner />
      <div className="container my-5">
        <div className="row justify-content-center g-4">
          <div className="col-sm-6 col-md-4 col-lg-3">
            <ProductCard
              name="Adidas Campus"
              price="150"
              imageUrl={campImg}
              color="Grey"
              size="43"
            />
          </div>

          <div className="col-sm-6 col-md-4 col-lg-3">
            <ProductCard
              name="Converse Chuck 70"
              price="100"
              imageUrl={conImg}
              color="Black"
              size="42"
            />
          </div>

          <div className="col-sm-6 col-md-4 col-lg-3">
            <ProductCard
              name="Asics Tiger"
              price="120"
              imageUrl={tigerImg}
              color="Black"
              size="46"
            />
          </div>
        </div>

        <div className="text-center mt-5">
          <PrimaryButton text="View more"/>
        </div>
      </div>
    </main>
  );
}

export default Home;
