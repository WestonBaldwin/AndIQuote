import { View, Text } from 'react-native'
import React, { useState, useEffect } from 'react'

const MealCard = ({id}) => {

    const [meal, setMeal] = useState(null);

    useEffect(() => {
        const getMeal = async () => {
            try {
                const response = await fetch(
                    `${"https://www.themealdb.com/api/json/v1/1"}/lookup.php?i=${id}`
                );
                const data = await response.json();
                setMeal(data.meals ? data.meals[0] : null);
            } catch (error) {
                console.error("Error getting meal by id:", error);
            }
        };
        getMeal();
    }, [id]);


    return (<Text>hi mom</Text>)


}

export default MealCard