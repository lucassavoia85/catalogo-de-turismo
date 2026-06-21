
import { Lugares } from "@/types/types";
import Card from "../Card";
import styles from "./grid.module.css";

type Props = {
    lugares: Lugares[];
}



const Grid = ({ lugares } : Props) => {

    return (
<section className={styles.grid}>
{lugares.map(lugar => <Card key={lugar.id} lugar={lugar} />)}

</section>
    )
}

export default Grid;