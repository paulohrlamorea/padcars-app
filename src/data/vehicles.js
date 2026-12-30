// Exemplo correto de estrutura hierárquica (sem risco de misturar marcas)
export const VEHICLE_DB = {
  Fiat: {
    Punto: {
      "Attractive 1.4": {
        anos: [2013, 2014, 2015, 2016, 2017],
        motores: ["1.4 8V Fire EVO Flex"]
      },
      "Essence 1.6": {
        anos: [2011, 2012, 2013, 2014, 2015, 2016, 2017],
        motores: ["1.6 16V E.torQ Flex"]
      },
      "Sporting 1.8": {
        anos: [2011, 2012, 2013, 2014, 2015, 2016, 2017],
        motores: ["1.8 16V E.torQ Flex"]
      },
      "T-Jet 1.4 Turbo": {
        anos: [2010, 2011, 2012, 2013, 2014, 2015, 2016],
        motores: ["1.4 16V T-Jet Turbo Gasolina"]
      }
    }
  },
  Chevrolet: {
    Cruze: {
      "LT / LTZ 1.8": {
        anos: [2012, 2013, 2014, 2015, 2016],
        motores: ["1.8 16V Ecotec Flex"]
      },
      "LT / LTZ / Premier 1.4 Turbo": {
        anos: [2017, 2018, 2019, 2020, 2021, 2022, 2023],
        motores: ["1.4 16V Ecotec Turbo Flex"]
      }
    }
  },
  Volkswagen: {
    Jetta: {
      "Comfortline 2.0": {
        anos: [2011, 2012, 2013, 2014, 2015, 2016],
        motores: ["2.0 8V Total Flex"]
      },
      "GLI 2.0 TSI": {
        anos: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        motores: ["2.0 16V EA888 Turbo Gasolina"]
      }
    }
  }
};