import styles from "./Notifications.module.css";
export const Notifications = () => {
  return (
    <form className={styles.account_container}>
      <h3>Уведомления</h3>
      <div className={styles.content_container}>
        <div className={styles.content}>
          <h4>Новые</h4>
          <div className={styles.content_new}>
            <div className={styles.notification}>
              <div className={styles.new_text}>
                <h4>Ваш заказ от 02.09.2025 оформлен и ожидает сборки</h4>
                <p>02.09.2025</p>
              </div>
              <button className={styles.btn}>К заказу</button>
            </div>
          </div>
        </div>
        <div className={styles.content}>
          <h4>Прочитанные</h4>
          <div className={styles.content_read}>
            <div className={styles.notification}>
              <div className={styles.read_text}>
                <h4>Ваш заказ от 02.09.2025 оформлен и ожидает сборки</h4>
                <p>02.09.2025</p>
              </div>
              <button className={styles.btn}>К заказу</button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
