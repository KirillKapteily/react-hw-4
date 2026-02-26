import styles from "./Friends.module.css"
import PropTypes from "prop-types"

export default function FriendInfo({ avatar, name, isOnline, id }) {
    return (
        <li className={styles.friends__item}>
            <span className={styles.status}><div className={`${styles.circle} ${isOnline ? styles.online : styles.offline}`}></div></span>
            <img className="avatar" src={avatar} alt={name} width="48" />
            <p className="name">{name}</p>
        </li>
    )
}

FriendInfo.propTypes = {
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string,
    isOnline: PropTypes.bool,
    id: PropTypes.number,
}

  