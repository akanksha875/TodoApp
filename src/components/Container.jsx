import styles from "../components/Container.module.css"

const Container = ({children}) => {
    return (
        <div className={styles.con}>{children}</div>
    )
}

export default Container;