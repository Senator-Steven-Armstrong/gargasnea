// import type { CSSProperties } from 'react';
import type { ReactNode } from 'react';

import BotNav from './BotNav.tsx';
import styles from './MainPage.module.css';
import TopNav from './TopNav.tsx';

function MainPage({ children }: { children: ReactNode }) {
  return (
    <div className={styles.container}>
      <TopNav />
      <div className={styles.childContainer}>{children}</div>
      <BotNav />
    </div>
  );
}

export default MainPage;
