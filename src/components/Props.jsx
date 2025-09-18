function Props(props){
    // props berfungsi untuk komunikasi antara parent dan child component
    return (
        <>
        <h3>{props.title}</h3>
        <small>Date: {props.date} Tags: {props.tags.join(", ")}</small>
        </>
    )
}

export default Props