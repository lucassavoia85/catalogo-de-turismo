import { Lugares } from "@/types/types";

import styles from './card.module.css';
type Props = {
    lugar: Lugares
}

const Card = ({ lugar }: Props) => {
    const { id, nome, descricao, local, tipo, imagem } = lugar;
    return (
        <div className={styles.card} key={id}>
            <img className={styles.card_img}src={imagem} alt={`Imagem do local ${nome}`} width={300} />
            <div className={styles.card_content}>
                <h3><strong>{nome}</strong></h3>
                <p><strong>Descrição:</strong> {descricao}</p>
                <p><strong>Local:</strong> {local}</p>
                <p><strong>Tipo:</strong> {tipo}</p>
            </div>
        </div>
    )
}

export default Card;