import { getCommon } from "@/api/controllers/coder-controller";
import { useEffect, useState } from "react";



const TestPage = () => {
    const [result, setResult] = useState("");

    const getData = () => {

        getCommon()
            .then((response) => {
                console.log(response);
                setResult(response.data)
            })
            .catch((e) => console.log(e));

    }


    return (
        <div>
            <button
            onClick={() => getData}
            >
                тест
            </button>

            <div>
                {result}
            </div>
        </div>
    )
}

export default TestPage