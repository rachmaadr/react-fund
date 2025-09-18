import { useState } from "react"
import Search from "../components/Search"
import BlogData from "../blog.json"
import Props from "../components/Props"
function Homepage(){
    const [posts, setPosts] = useState(BlogData);
    const [totalBLog, setTotalBlog] = useState(0);
    const searchChange = (value) => {
        // Ubah ke lowercase untuk pencarian case-insensitive
        const searchValue = value.toLowerCase();
        const filteredData = BlogData.filter(item => 
            item.title.toLowerCase().includes(searchValue)
        );
        setPosts(filteredData);
        setTotalBlog(filteredData.length);
    }
    return(
        <>
        <h1>Simple Blog</h1>
        <Search searchChange={searchChange} totalBLog={totalBLog}/>
        {/* menggunakan destructuring parameter untuk mendapatkan nilai dari array object */}
        <div>{posts.map(({title,tags,date},index) => (
            <Props key={index}
            //meggunakan spread attribute untuk mengakses array object
            {...{title,tags,date}} />
        ))}</div>
        </>
    )
}
export default Homepage