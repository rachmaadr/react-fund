function Article(){
    const name = "Dhani";
    const title = ["Belajar react Dasar", "Belajar Full-stack react Dasar"];

    return (
        <>
            <h1>{name}</h1>
            {title.map((index, item) => (
                <p key={item}>{index}</p>
            ))}
        </>
    )
}
export default Article