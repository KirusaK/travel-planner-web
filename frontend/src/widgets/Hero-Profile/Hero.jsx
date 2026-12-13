import styles from "./Hero.module.scss";
import uploadIcon from "../../shared/assets/image/Upload.svg";
import avatar from "../../shared/assets/image/avatar.png";
import uploadIcon2 from "../../shared/assets/image/Pen.svg";
import Cover from "../../shared/assets/image/cover.svg";
import { useAuth } from "../../shared/context/AuthContext.jsx";

export const Hero = () => {
  const { user } = useAuth();

  return (
    <section className={styles.hero}>
      <div className={styles.hero_cover}>
        <img src={Cover} alt="Cover" className={styles.hero_coverImage} />
      </div>

      <div className={styles.hero_user}>
        <div className={styles.hero_userImage}>
          <img src={avatar} alt="Profile" className={styles.hero_avatar} />
        </div>
        <h1>{user?.name}</h1>

        <p>{user?.email}</p>
      </div>
    </section>
  );
};
