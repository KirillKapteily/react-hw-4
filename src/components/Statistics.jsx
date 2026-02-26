import StatisticsInfo from "./StatisticsInfo";
import styles from "./Statistics.module.css"


export default function Statistics({ stats }) {
    return (
        <div className={styles.stats}>
           
            {
                stats.map(stat => {
                    return (
                        <StatisticsInfo
                            key={stat.label}
                            label={stat.label}
                            percentage={stat.percentage}
                        />
                    )
                })
            }
        </div>
    )
}