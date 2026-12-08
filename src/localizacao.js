// Geolocalização (R6): pega a posição do aparelho e calcula a distância
// até cada trilha.

// Usado enquanto a pessoa não libera a localização
export const CENTRO_DE_SAO_CARLOS = {
  latitude: -22.0175,
  longitude: -47.8908,
  origem: 'padrao',
};

// Envolve a API do navegador (que usa callbacks) numa Promise
export function pedirLocalizacao() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Este navegador não tem geolocalização.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude, origem: 'gps' }),
      (erro) =>
        reject(
          new Error(
            erro.code === erro.PERMISSION_DENIED
              ? 'Você não liberou o acesso à localização.'
              : 'Não deu para descobrir onde você está.',
          ),
        ),
      { timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  });
}

// Distância em linha reta entre dois pontos na Terra (fórmula de Haversine), em km
export function distanciaKm(a, b) {
  const raio = 6371;
  const rad = (graus) => (graus * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * raio * Math.asin(Math.sqrt(h));
}

export function formatarDistancia(km) {
  return km < 1 ? 'a menos de 1 km' : `a ${Math.round(km)} km`;
}
