import styles from "./Statistics.module.css"

export default function StatisticsInfo({ label, percentage }) {
  return (
    <>
    <section className={styles.statistics}>
      <ul className={styles.stat__list}>
       <li className={styles.stat__item} style={{ backgroundColor: getBack(label) }}>
  <span className={styles.stat__label}>{label}</span>
  <span className={styles.stat__percentage}>{percentage}%</span>
</li>

      </ul>
    </section>
    </>
    
  )
}

const getBack= (label)=>{
switch (label) {
  case '.docx':
    return 'blue'
    break;
    case '.pdf':
    return 'purple'
    break;
    case '.mp3':
    return 'red'
    break;
    case '.psd':
    return 'teal'
    break;

  default:
       return 'blue'
    break;
}
}