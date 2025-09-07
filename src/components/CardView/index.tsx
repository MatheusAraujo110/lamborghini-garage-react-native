import React, { useState, useEffect } from "react";
import { Text, View, Button, Image } from "react-native";

import { styles } from "./style";
import Logo from "../../../assets/logo.png"
import Devider from "../Devider";
import { CAR_ASSETS_BASE_URL } from "../constantes/car";
import BuyButton from "../BuyButton";
import { CarModel } from "./props";
import { loadCarData, handlePreviousItem, handleNextItem } from "./actions";

export default function CardView() {
    const [carData, setCarData] = useState<CarModel | null>(null)

    useEffect(() => {
        (async () => {
            await loadCarData(1, setCarData)
        })()
    }, [])

    const renderLogoBox = () => (
        <View style={styles.logoContainer}>
            <Image
                source={Logo}
                style={styles.imageLogo}
            />
        </View>
    )

    const renderCarDetail = () => (
        <View style={{ alignItems: "center" }}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>{carData?.carName}</Text>
        </View>
    )

    const renderCarImage = () => (
        <Image
            style={styles.image}
            source={{ uri: `${CAR_ASSETS_BASE_URL}${carData?.id}.png` }}
        />
    )

    const renderPriceControls = () => (
        <View style={styles.priceLabelControlsContainer}>
            <Button title="<" color={"#01a6b3"} onPress={() => handlePreviousItem(carData, setCarData)} />
            <Text style={styles.priceLabel}> {carData?.price} </Text>
            <Button title=">" color={"#01a6b3"} onPress={() => handleNextItem(carData, setCarData)} />
        </View>
    )

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            <Devider />
            {renderCarDetail()}
            {renderCarImage()}
            <Devider />
            <BuyButton />
            {renderPriceControls()}
        </View>
    )
}   