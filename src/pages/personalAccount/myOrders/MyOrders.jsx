import styles from "./MyOrders.module.css";
export const MyOrders = () => {
  return (
    <form className={styles.account_container}>
      <h3>Мои заказы</h3>
      <div className={styles.content_container}>
        <div className={styles.content}>
          <div className={`${styles.order_date}`}>
            <h3>Заказ от 02.09.2025</h3>
            <p>Оформлен</p>
          </div>
          <div className={`${styles.order_img} ${styles.order}`}>
            <img src="" alt="" />
          </div>
          <div className={`${styles.quantity} ${styles.order}`}>
            <p>3 товара на сумму</p>
            <h4>1 600 ₽</h4>
          </div>
          <div className={`${styles.receiving} ${styles.order}`}>
            <p>Способ получения</p>
            <h4>Самовывоз</h4>
          </div>
          <div className={`${styles.payment_method} ${styles.order}`}>
            <p>Способ оплаты</p>
            <h4>Наличными при получении</h4>
          </div>
          <div className={`${styles.delivery_date} ${styles.order}`}>
            <p>Дата доставки</p>
            <h4>11 сентября, 11:00 - 13:00</h4>
          </div>
        </div>
      </div>
    </form>
  );
};
