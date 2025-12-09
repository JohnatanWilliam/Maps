import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';

type PointOfInterest = {
  id: number;
  title: string;
  latitude: number;
  longitude: number;
  description: string;
};

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [userLocation, setUserLocation] = useState<Location.LocationObjectCoords | null>(null);

  const initialRegion: Region = {
    latitude: -21.5556,  
    longitude: -45.4364,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };

  const pointsOfInterest: PointOfInterest[] = [
    {
      id: 1,
      title: "Terreno da suposta aparição (Rua Benevenuto Braz Vieira)",
      latitude: -21.5530, 
      longitude: -45.4340,
      description: "Terreno onde as meninas teriam visto o ET em 1996.",
    },
    {
      id: 2,
      title: "Memorial do ET (Vila Paiva)",
      latitude: -21.5665, 
      longitude: -45.4450,
      description: "Memorial inaugurado em 2022 com planetário e exposições sobre o caso.",
    },
    {
      id: 3,
      title: "Estátua / nave no Centro (Praça Getúlio Vargas / Av. Francisco Navarra)",
      latitude: -21.55843,
      longitude: -45.43982, 
      description: "Estátua do ET + nave espacial — ícone turístico central.",
    },
    {
      id: 4,
      title: "Praça José Rezende de Paiva (estátuas do ‘ET verdadeiro’)",
      latitude: -21.55779,
      longitude: -45.439695,
      description: "Estátuas no local onde há representações fiéis da criatura descrita.",
    },
    {
      id: 5,
      title: "Ponto de ônibus em forma de nave (Av. Princesa do Sul / outros)",
      latitude: -21.5730, 
      longitude: -45.4480,
      description: "Ponto de ônibus temático com formato de nave espacial.",
    },
    {
      id: 6,
      title: "Zoológico / Parque Zoobotânico (Jardim Petrópolis)",
      latitude: -21.5340,
      longitude: -45.4350,
      description: "Zoológico de Varginha — ponto incluído na rota do ET.",
    },
    {
      id: 7,
      title: "Prefeitura de Varginha (Elevador em formato de nave)",
      latitude: -21.5550,
      longitude: -45.4360,
      description: "Prédio da Prefeitura com referência temática ao ET.",
    },
    {
      id: 8,
      title: "Aeroporto de Varginha (SBVG) — nave espacial temática",
      latitude: -21.5911,
      longitude: -45.4740, 
      description: "Aeroporto com prédio alusivo a objeto voador não-identificado.",
    },
  ];

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setHasPermission(status === 'granted');
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setUserLocation(loc.coords);
      }
    })();
  }, []);

  if (hasPermission === null) {
    return <Text>Carregando...</Text>;
  }
  if (hasPermission === false) {
    return <Text>Permissão de localização negada.</Text>;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {pointsOfInterest.map((poi) => (
          <Marker
            key={poi.id}
            coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
            title={poi.title}
            description={poi.description}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
