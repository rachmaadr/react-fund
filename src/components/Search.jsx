import { useState } from "react"

function Search(props) {
    const [search, setSearch] = useState("");

    const searchChange = (event) => {
        setSearch(event.target.value)
        //mengembalikan value ke parent komponen
        props.searchChange(event.target.value)
    }
    return (
        <>
            <div>Cari : <input onChange={searchChange} type="text" /></div>
            <p>Ditemukan {props.totalBLog} data dengan pencarian {search}</p>
        </>
    )
}
export default Search