import FriendInfo from "./FriendInfo"
import styles from "./Friends.module.css"

export default function FriendList({ friends }) {
    return (
        <ul className={styles.friends__list}>
            {
                friends.map(friend => {
                    return (
                        <FriendInfo
                        key={friend.id}
                            name={friend.name}
                            avatar={friend.avatar}
                            isOnline={friend.isOnline}
                        />
                    )
                })
            }
        </ul>
    )
}
