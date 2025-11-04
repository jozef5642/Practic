import styles from "./OrderHistory.module.css";
export const OrderHistory = () => {
  return (
    <form className={styles.account_container}>
      <h3>История заказов</h3>
      <div className={styles.content_container}>
        <div className={styles.content}>
          <div className={`${styles.order_date}`}>
            <h3>Заказ от 02.05.2025</h3>
            <p>Завершен</p>
          </div>
          <div className={`${styles.order_img} ${styles.order}`}>
            <img src="" alt="" />
          </div>
          <div className={`${styles.quantity} ${styles.order}`}>
            <p>1 товар на сумму</p>
            <h4>400 ₽</h4>
          </div>
          <div className={`${styles.receiving} ${styles.order}`}>
            <p>Способ получения</p>
            <h4>Почта России</h4>
          </div>
          <div className={`${styles.payment_method} ${styles.order}`}>
            <p>Способ оплаты</p>
            <h4>Банковской картой на сайте</h4>
          </div>
          <div className={`${styles.delivery_date} ${styles.order}`}>
            <p>Дата доставки</p>
            <h4>4 мая, 11:00 - 13:00</h4>
          </div>
        </div>

        <div className={styles.content}>
          <div className={`${styles.order_date}`}>
            <h3>Заказ от 02.05.2025</h3>
            <p>Завершен</p>
          </div>
          <div className={`${styles.order_img} ${styles.order}`}>
            <img src="" alt="" />
          </div>
          <div className={`${styles.quantity} ${styles.order}`}>
            <p>1 товар на сумму</p>
            <h4>400 ₽</h4>
          </div>
          <div className={`${styles.receiving} ${styles.order}`}>
            <p>Способ получения</p>
            <h4>Почта России</h4>
          </div>
          <div className={`${styles.payment_method} ${styles.order}`}>
            <p>Способ оплаты</p>
            <h4>Банковской картой на сайте</h4>
          </div>
          <div className={`${styles.delivery_date} ${styles.order}`}>
            <p>Дата доставки</p>
            <h4>4 мая, 11:00 - 13:00</h4>
          </div>
        </div>
      </div>
    </form>
  );
};
