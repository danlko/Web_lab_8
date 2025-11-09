import campImg from '../assets/campus.jpg';
import conImg from '../assets/converse.jpg';
import tigerImg from '../assets/tiger.jpg';
import PrimaryButton from '../components/PrimaryButton';

const products = [
  {
    id: 1,
    name: "Adidas Campus",
    price: "150",
    imageUrl: campImg,
    color: "Grey",
    size: "43"
  },
  {
    id: 2,
    name: "Converse Chuck 70",
    price: "100",
    imageUrl: conImg,
    color: "Black",
    size: "42"
  },
  {
    id: 3,
    name: "Asics Tiger",
    price: "120",
    imageUrl: tigerImg,
    color: "Black",
    size: "46"
  }
];
    
function CatalogPage() {
  return (
    <div className="container my-5">
      <div className="d-flex flex-wrap gap-2 mb-4 justify-content-center">
        <select className="form-select w-auto">
          <option>Color</option>
          <option>Black</option>
          <option>Grey</option>
          <option>White</option>
        </select>
        <select className="form-select w-auto">
          <option>Size</option>
          <option>42</option>
          <option>43</option>
          <option>44</option>
          <option>46</option>
        </select>
        <select className="form-select w-auto">
          <option>Price</option>
          <option>&lt; 150</option>
          <option>&gt;= 150</option>
        </select>
        <PrimaryButton text="Apply Filters"/>
      </div>

      <div className="row g-4 justify-content-center">
        {products.map(product => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm border-0 text-center">
              <img
                src={product.imageUrl}
                className="card-img-top"
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">{product.name}</h5>
                <p className="text-muted small flex-grow-1">
                  Color: {product.color}, Size: {product.size}
                </p>
                <p className="fw-bold mb-1">Price: ${product.price}</p>
                <PrimaryButton text="View more"/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CatalogPage;