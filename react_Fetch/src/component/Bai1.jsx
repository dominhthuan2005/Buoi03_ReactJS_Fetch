import { useEffect, useState } from "react";

function Bai1() {
    const [data, setDatas] = useState([]);

    useEffect(() => {
        const url = "https://jsonplaceholder.typicode.com/users";
        var fetchData = fetch(url);
        fetchData.then(res => res.json())
            .then(data => {
                setDatas(data);
                console.log(data);
                return data;
            })
    }, []); //[] chan fect nhieu lan


    return (
        <>
            <div>
                {data.map(data => (
                    <div key={data.id}>
                        <p>Name: {data.name}</p> <br />
                        <p>Email: {data.email}</p>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Bai1
