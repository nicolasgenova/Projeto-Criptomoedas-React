import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { CoinProps } from '../home/homeIndex'
import styles from './detail.module.css'

interface ResponseData {
    data: CoinProps[]
}

interface ErrorData{
    error: string;
}
type DataProps = ResponseData | ErrorData
export function Detail(){

    const { cripto } = useParams();
    const navigate = useNavigate();

    const [coin, setCoin] = useState<CoinProps>()
    const [loading, setLoading] = useState(true);

    useEffect(() => {
 async function getCoin() {
    try {
        fetch(`https://rest.coincap.io/v3/assets?ids=${cripto}`, {
            headers: {
                'Authorization': 'Bearer 816a310207100636d6586259029cf7176a5be1494e57a3fc9a81b992c9bf7d9f',
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then((data: DataProps) => {
            if ("error" in data || !data.data.length) {
                navigate("/")
                return;
            }

            const coinData = data.data[0];

            const price = Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            });

            const priceCompact = Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                notation: "compact"
            });

            const resultData = {
                ...coinData,
                formatedPrice: price.format(Number(coinData.priceUsd)),
                formatedMarket: priceCompact.format(Number(coinData.marketCapUsd)),
                formatedVolume: priceCompact.format(Number(coinData.volumeUsd24Hr)),
            };
            setCoin(resultData);
            setLoading(false);
        })
    } catch (err) {
        console.error("Erro ao buscar dados da API:", err);
        navigate("/");

        }
    }
    getCoin();
}, [cripto]);

if(loading || !coin){
    return(
        <div className={styles.container}>
            <h4 className={styles.center}>Carregando...</h4>
        </div>
    ) 
}

    return(
        <div className={styles.container}>
            <h1 className={styles.center}>{coin?.name}</h1>
            <h1 className={styles.center}>{coin?.symbol}</h1>

            <section className={styles.content}>
                {coin?.symbol && (
                    <img
                        src={`https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png`}
                        alt="Logo da Moeda"
                        className={styles.logo}
                    />
                )}
                <h1>{coin?.name} | {coin?.symbol}</h1>
                <p><strong>Preço: </strong>{coin?.formatedPrice}</p>

                <a>
                    <strong>Mercado: </strong>{coin?.formatedMarket}
                </a>

                <a>
                    <strong>Volume: </strong>{coin?.formatedVolume}
                </a>

                <a>
                    <strong>Mudança 24h: </strong><span className={Number(coin?.changePercent24Hr) > 0 ? styles.profit : styles.loss}>{Number(coin?.changePercent24Hr).toFixed(3)}</span>
                </a>
            </section>
        </div>
    );
}