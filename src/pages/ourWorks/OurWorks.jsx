import styles from "./OurWorks.module.css";
import { useState } from "react";
import { products } from "./productsData";
import { Breadcrumbs } from "../../components/breadcrumbs/Breadcrumbs";

export const OurWorks = () => {
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = products.slice(startIndex, endIndex);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const goPrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const ProductCard = ({ product }) => {
    return (
      <div className={styles.product_card}>
        <img src={product.imgSrc} alt="Ткань" className={styles.card_img} />
        <div className={styles.name_card}>
          <h3>{product.name}</h3>
          <button className={styles.buy_btn}>Посмотреть</button>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.wrapper}>
      <Breadcrumbs />
      <h3 className={styles.title}>Работы из наших тканей</h3>
      <div className={styles.content_container}>
        <div className={styles.product_cards}>
          {currentItems.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <div className={styles.page_btns}>
          <button onClick={goPrev} className={styles.btn_move}>
            Назад
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i + 1)}
              className={`${styles.page_number} ${
                currentPage === i + 1 ? styles.active_page : ""
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button onClick={goNext} className={styles.btn_move}>
            Вперед
          </button>
        </div>
      </div>
    </div>
  );
};
