import { Component } from "react";
import { Link } from "react-router-dom";
import type { IProduct, IProductsResponse } from "../types";
import { withRouter, type WithRouterProps } from "../withRouter";

interface State {
  products: IProduct[];
  loading: boolean;
  page: number;
  total: number;
}

type Props = WithRouterProps;

const LIMIT = 12;

class ProductList extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      products: [],
      loading: false,
      page: 1,
      total: 0,
    };
  }

  componentDidMount() {
    this.fetchProducts();
  }

  componentDidUpdate(_prevProps: Props, prevState: State) {
    if (prevState.page !== this.state.page) {
      this.fetchProducts();
    }
  }

  fetchProducts = async () => {
    this.setState({ loading: true });
    try {
      const { page } = this.state;
      const skip = (page - 1) * LIMIT;

      const response = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`,
      );
      const data: IProductsResponse = await response.json();

      this.setState({
        products: data.products,
        total: data.total,
        loading: false,
      });

      window.scrollTo(0, 0);
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  };

  handlePrev = () => {
    this.setState((prev) => ({ page: Math.max(1, prev.page - 1) }));
  };

  handleNext = () => {
    this.setState((prev) => ({ page: prev.page + 1 }));
  };

  render() {
    const { products, loading, page, total } = this.state;

    if (loading) return <div className="loader">Загрузка...</div>;

    return (
      <div className="container">
        <h1>Каталог (Class Component)</h1>
        <div className="product-grid">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-card"
            >
              <img src={product.thumbnail} alt={product.title} />
              <div className="card-info">
                <h3>{product.title}</h3>
                <p className="price">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="pagination">
          <button disabled={page === 1} onClick={this.handlePrev}>
            Назад
          </button>
          <span>Страница {page}</span>
          <button disabled={page * LIMIT >= total} onClick={this.handleNext}>
            Вперед
          </button>
        </div>
      </div>
    );
  }
}

export default withRouter(ProductList);
