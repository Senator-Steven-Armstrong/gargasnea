import { MdOutlineHome } from 'react-icons/md';
import { MdOutlineAutoGraph } from 'react-icons/md';
import styles from './BotNav.module.css';

function BotNav() {
  return (
    <div className={styles.container}>
      <div className={styles.navbar}>
        <div className={styles.button}>
          <MdOutlineHome />
        </div>
        <div className={styles.playButton}>
          <img
            width={100}
            height={100}
            src={'src\\assets\\playButton.svg'}
            alt="playButton"
          />
        </div>
        <div className={styles.button}>
          <MdOutlineAutoGraph />
        </div>
      </div>
    </div>
  );
}

export default BotNav;
