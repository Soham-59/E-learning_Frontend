import { useContext } from "react";
import { MyContext } from "../Context/MyContext";


export default function Card() {
    const { cardData, SetCardData } = useContext(MyContext);

    const get_data = () => {
        console.log(cardData);
    };

    return (
        <div>
            <h1>Hello card called</h1>
            <button onClick={get_data}>Show data</button>
            <div>
                {
                    // Check if cardData exists and has a valid data property
                    cardData  && cardData.data &&  cardData.data.length > 0 ?  (
                        <div>
                            {cardData.data.map((course, index) => (
                                <div>
                                    {/* <img src={course.data.image_link} alt="course_image"></img> */}
                                    <h1 key={index}>{course.c_name}</h1>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>No courses</div>
                    )
                }
            </div>
        </div>
    );
}
