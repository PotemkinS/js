
import styles from './styles.module.scss'

interface Props {
  image: string;
  title: string;
  stars: string;
  updated: string;
  subtitle: string;
  onClick?: React.MouseEventHandler;
  className?: string;
}

const Card = ({ image, title, subtitle, onClick, className, updated, stars }: Props) => {
  return (
    <div 
      className={styles.cardRoot} 
      onClick={onClick}
    >
      <img src={image} alt={''} />
      <div className={styles.cardText}>
        <div className={styles.cardRepoName}>{title}</div>
        <div >{subtitle}</div>
        <div className={styles.cardInfo}>☆{stars}⠀⠀⠀Updated {updated}</div>
      </div>
    </div>
  )
}

export default Card
