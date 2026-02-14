import { Component } from "react";
import { Link } from "react-router-dom";
import type { IProduct } from "../types";

import { withRouter, type WithRouterProps } from "../withRouter";

interface State {
  product: IProduct | null;
  loading: boolean;
}

type Props = WithRouterProps;

class ProductPage extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      product: null,
      loading: true,
    };
  }

  componentDidMount() {
    const { id } = this.props.router.params;
    if (id) {
      this.fetchProduct(id);
    }
  }

  fetchProduct = async (id: string) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      this.setState({ product: data, loading: false });
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  };

  render() {
    const { product, loading } = this.state;

    if (loading) return <div className="loader">Загрузка...</div>;
    if (!product) return <div>Товар не найден</div>;

    return (
      <div className="container product-details">
        <Link to="/" className="back-link">
          ← Назад
        </Link>

        <div className="details-content">
          <div className="image-gallery">
            <img
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              className="main-image"
            />
          </div>

          <div className="info">
            <h1>{product.title}</h1>
            <p>Бренд: {product.brand}</p>
            <p className="category">Категория: {product.category}</p>
            <p className="description">{product.description}</p>
            <h2 className="price-tag">${product.price}</h2>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(ProductPage);
