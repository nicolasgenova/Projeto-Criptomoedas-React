import styles from './home.module.css'
import { BsSearch } from 'react-icons/bs';
import { Link, useNavigate } from 'react-router-dom'
import { useState, FormEvent, useEffect } from 'react'


export interface CoinProps{
    id: string;
    name: string;
    symbol: string;
    priceUsd: string;
    vwap24Hr: string;
    changePercent24Hr: string;
    rank: string;
    supply: string;
    maxSupply: string;
    marketCapUsd: string;
    volumeUsd24Hr: string;
    explorer: string;
    formatedPrice?: string;
    formatedMarket?: string;
    formatedVolume?: string;
}

interface DataProps{
    data: CoinProps[]
}


export function Home(){

    const [input, setInput] = useState("")
    const [coins, setCoins] = useState<CoinProps[]>([])
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        getData();
    }, [offset])

    async function getData(){
        fetch(`https://rest.coincap.io/v3/assets?limit=10&offset=${offset}&apiKey=816a310207100636d6586259029cf7176a5be1494e57a3fc9a81b992c9bf7d9f`)
        .then (response => response.json())
        .then((data: DataProps) =>{
            const coinsData = data.data;

            const price = Intl.NumberFormat("en-US", {
                style: "currency", //convertendo string para a moeda Dolar
                currency: "USD"
            })

            const priceCompact = Intl.NumberFormat("en-US", {
                style: "currency", //convertendo string para a moeda Dolar
                currency: "USD",
                notation: "compact"
            })

            

            const formatedResult = coinsData.map((item) => {
                const formated = {
                    ...item, //percorre o array e adiciona a mais o formatedPrice além do que já tinha
                    formatedPrice: price.format(Number(item.priceUsd)),
                    formatedMarket: priceCompact.format(Number(item.marketCapUsd)),
                    formatedVolume: priceCompact.format(Number(item.volumeUsd24Hr)),

                }
                return formated;
            })
        const listCoins = [...coins, ...formatedResult]
        setCoins(listCoins);
        })
    }
    const navigate = useNavigate();

        function handleSubmit(e: FormEvent){
        e.preventDefault();
        
        if(input === "") return;

        navigate(`/detail/${input}`)
        
    }

    function handleGetMore(){
        if(offset === 0){
            setOffset(10)
            return;
        }
        setOffset(offset+10)
    }

    return(
        <main className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <input  
                    type="text"
                    placeholder='Digite o nome da moeda...'
                    value={input}
                    onChange={ (e) => setInput(e.target.value)}>
                </input>
                <button
                    type='submit'>
                        <BsSearch size={30} color="#fff"/>
                </button>
            </form>

            <table>
                <thead>
                    <tr>
                        <th scope="col">Moeda</th>
                        <th scope="col">Valor Mercado</th>
                        <th scope="col">Preço</th>
                        <th scope="col">Volume</th>
                        <th scope="col">Mudança %</th>
                    </tr>
                </thead>

                <tbody id="tbody">

                   {coins.length > 0 && coins.map((item) => (

                        <tr className={styles.tr} key={item.id}>

                            <td className={styles.tdLabel} data-label="Moeda">

                                <div className={styles.name}>

                                    <img   
                                        className={styles.logoCripto}
                                        alt="Logo Cripto"
                                        src={`https://assets.coincap.io/assets/icons/${item.symbol.toLowerCase()}2@2x.png`}>
                                    </img>

                                    <Link to={`/detail/${item.id}`}>
                                        <span>
                                            {item.name}
                                        </span> | {item.symbol}
                                    </Link>

                                </div>
                            </td>

                            <td className={styles.tdLabel} data-label="Valor Mercado">
                                {item.formatedMarket}
                            </td>

                            <td className={styles.tdLabel} data-label="Preço">
                                {item.formatedPrice}
                            </td>

                            <td className={styles.tdLabel} data-label="Volume">
                                {item.formatedVolume}
                            </td>

                            <td className={Number(item.changePercent24Hr) > 0 ? styles.tdProfit : styles.tdLoss} data-label="Mudança">
                                <span>{Number(item.changePercent24Hr).toFixed(3)}</span>
                            </td>
                        </tr>
                   ))}
                </tbody>
            </table>
            <button className={styles.buttonMore} onClick={handleGetMore}>
                Carregar mais
            </button>
        </main>
    );
}