import Link from "next/link";

import styles from "./header.module.css";
const Header  = () => {
    return(
      
        <header className={styles.header}>
            <div className={styles.header_container}>
              <Link href="/">  
              <h1 className={styles.header_logo}>Catálogo de Turismo</h1>
              </Link>
            <nav className={styles.header_nav}>
                <Link href="/destinos/em-alta"><strong>Em Alta</strong></Link>
                <Link  href="/"><strong>Todos os Nossos Destinos</strong></Link>
            </nav>
            </div>
        </header>
    );
    
}
export default Header;