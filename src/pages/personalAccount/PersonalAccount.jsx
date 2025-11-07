import styles from "./PersonalAccount.module.css";
import { Tabs } from "radix-ui";
import { AccountData } from "./accountData/AccountData";
import { MyOrders } from "./myOrders/MyOrders";
import { OrderHistory } from "./orderHistory/OrderHistory";
import { Notifications } from "./notifications/Notifications";
import { Breadcrumbs } from "../../components/breadcrumbs/Breadcrumbs";

export const PersonalAccount = () => {
  return (
    <div className={styles.wrapper}>
      <Breadcrumbs />
      <Tabs.Root className={styles.tabs_root} defaultValue="account">

        <Tabs.List className={styles.account_navigation}>
          <Tabs.Trigger value="account" className={styles.link}>
            Аккаунт
          </Tabs.Trigger>
          <Tabs.Trigger value="orders" className={styles.link}>
            Мои заказы
          </Tabs.Trigger>
          <Tabs.Trigger value="history" className={styles.link}>
            История заказов
          </Tabs.Trigger>
          <Tabs.Trigger value="notification" className={styles.link}>
            Уведомления
          </Tabs.Trigger>
        </Tabs.List>


        <Tabs.Content value="account" className={styles.content}>
          <AccountData />
        </Tabs.Content>
        <Tabs.Content value="orders" className={styles.content}>
          <MyOrders />
        </Tabs.Content>
        <Tabs.Content value="history" className={styles.content}>
          <OrderHistory />
        </Tabs.Content>
        <Tabs.Content value="notification" className={styles.content}>
          <Notifications />
        </Tabs.Content>

      </Tabs.Root>
    </div>
  );
};


