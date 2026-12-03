import blastAsset from "@/assets/real-blast.jpg.asset.json";
import riceAsset from "@/assets/real-rice.jpg.asset.json";
import potatoAsset from "@/assets/real-potato.jpg.asset.json";
import tomatoAsset from "@/assets/real-tomato.jpg.asset.json";
import wheatAsset from "@/assets/real-wheat.jpg.asset.json";
import juteAsset from "@/assets/real-jute.jpg.asset.json";

export const photos = {
  blast: { ...blastAsset, ...{"author": "Yulin Jia / USDA Agricultural Research Service", "source": "https://commons.wikimedia.org/wiki/File:Rice_blast_Magnaporthe_grisea.jpg", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"} },
  rice: { ...riceAsset, ...{"author": "Shahidul Hasan Roman", "source": "https://commons.wikimedia.org/wiki/File:A_paddy_field_(rice_field)_in_bangladesh.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"} },
  potato: { ...potatoAsset, ...{"author": "Willem van Aken, CSIRO", "source": "https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_4060_Potato_crop_on_farm_near_Atherton_QLD.jpg", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0"} },
  tomato: { ...tomatoAsset, ...{"author": "Clintacc", "source": "https://commons.wikimedia.org/wiki/File:Ripe_tomato_on_tomato_plant_in_home_garden.jpg", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"} },
  wheat: { ...wheatAsset, ...{"author": "Chris Reynolds", "source": "https://commons.wikimedia.org/wiki/File:Ears_of_Wheat_just_before_harvesting_-_geograph.org.uk_-_1440344.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"} },
  jute: { ...juteAsset, ...{"author": "Engr.Raju", "source": "https://commons.wikimedia.org/wiki/File:Jute_Field.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"} },
};

export const cropPhotos: Record<string, typeof photos.rice> = { Rice: photos.rice, Potato: photos.potato, Tomato: photos.tomato, Wheat: photos.wheat, Jute: photos.jute };
