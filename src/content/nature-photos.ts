/**
 * Nature photos for the "A Verse to Meditate On" page: one per day, changing at
 * midnight Eastern time, just like the verse. The page steps through them in a
 * scattered (but fixed) order, and the cycle repeats once all have been shown.
 *
 * Only photos whose licence we checked on the photographer's own page and that
 * need nothing beyond credit are used: Creative Commons BY or BY-SA, or work of
 * the U.S. government (public domain). Photos with "non-commercial" or "no
 * derivatives" licences were left out on purpose. Each photo is shown whole (not
 * cropped), with its title, photographer and licence linked underneath.
 *
 * To add a photo: open its page, confirm the licence there, then add a block with
 * the direct image address, a short description, its title, the photographer, the
 * photo's page, and the licence name and its link.
 * (38 photos, so the cycle repeats about every 38 days.)
 */

export type NaturePhoto = {
  src: string;
  alt: string;
  title: string;
  credit: string;
  creditUrl: string;
  license: string;
  licenseUrl: string;
};

const BY2 = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" };
const BYSA2 = { license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" };
const BYSA3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const PUBLIC = { license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/" };
const GOV = { license: "Public domain (U.S. government work)", licenseUrl: "https://www.usa.gov/government-works" };

/**
 * Special pictures for particular dates, keyed "MM-DD". They repeat every year and
 * take the place of that day's nature photo, without changing the other days.
 */
export const holidayPhotos: Record<string, NaturePhoto> = {
  "12-25": {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/05/Gerard_van_Honthorst_-_Adoration_of_the_Shepherds_%281622%29.jpg",
    alt: "A painting of the Nativity: Mary, Joseph and the shepherds gathered around the baby Jesus in the manger",
    title: "Adoration of the Shepherds (1622)",
    credit: "Gerard van Honthorst",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gerard_van_Honthorst_-_Adoration_of_the_Shepherds_(1622).jpg",
    ...PUBLIC,
  },
};

export const naturePhotos: NaturePhoto[] = [
  {
    src: "https://live.staticflickr.com/1318/576400077_2187664867_b.jpg",
    alt: "Layered mountain ridges at sunrise in the Joyce Kilmer Forest",
    title: "Easter Morning Mountain Sunrise",
    credit: "anoldent",
    creditUrl: "https://www.flickr.com/photos/anoldent/576400077",
    ...BYSA2,
  },
  {
    src: "https://live.staticflickr.com/5568/15117707696_8a944c33d4_b.jpg",
    alt: "Sunrise over Shadow Mountain Lake, with mist and mountain peaks in the distance",
    title: "Rocky Mountain Sunrise, CO 8-12",
    credit: "Don Graham",
    creditUrl: "https://www.flickr.com/photos/23155134@N06/15117707696",
    ...BYSA2,
  },
  {
    src: "https://live.staticflickr.com/4893/39940844373_6fc2763c7e_b.jpg",
    alt: "Morning light and clouds over Stone Mountain",
    title: "Stone Mountain Sunrise",
    credit: "formulanone",
    creditUrl: "https://www.flickr.com/photos/formulanone/39940844373",
    ...BYSA2,
  },
  {
    src: "https://live.staticflickr.com/7135/7747981944_8f255b770c_b.jpg",
    alt: "Sunrise and clouds over Cadillac Mountain in Acadia National Park",
    title: "Cadillac Mountain Sunrise",
    credit: "Chris Potako",
    creditUrl: "https://www.flickr.com/photos/chrispotako/7747981944",
    ...BY2,
  },
  {
    src: "https://live.staticflickr.com/4275/34502132490_bdc09575b1_b.jpg",
    alt: "Cutoff Mountain at sunrise, reflected in still water in Yellowstone National Park",
    title: "Cutoff Mountain sunrise reflection",
    credit: "NPS / Jacob W. Frank, Yellowstone National Park",
    creditUrl: "https://www.flickr.com/photos/yellowstonenps/34502132490",
    ...PUBLIC,
  },
  {
    src: "https://live.staticflickr.com/8019/7695199222_bd81bb445e_b.jpg",
    alt: "Trees in a forest",
    title: "Forest trees",
    credit: "Melissa Smith",
    creditUrl: "https://www.flickr.com/photos/69370495@N07/7695199222",
    ...BY2,
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Hoh_rain_forest_trees.jpg",
    alt: "Trees and roots in the Hoh Rain Forest",
    title: "Hoh rain forest trees",
    credit: "Goldom",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hoh_rain_forest_trees.jpg",
    ...BYSA3,
  },
  {
    src: "https://live.staticflickr.com/3821/13567832225_ea1d8a3deb_b.jpg",
    alt: "Waves rolling onto Dalbeg Beach on the Isle of Lewis",
    title: "Dalbeg Beach",
    credit: "Chris Combe",
    creditUrl: "https://www.flickr.com/photos/cosmicherb70/13567832225",
    ...BY2,
  },
  {
    src: "https://live.staticflickr.com/7136/6997737191_5b63d642bb_b.jpg",
    alt: "Wildflowers in a mountain meadow above Paradise, Mount Rainier National Park",
    title: "Wildflower Meadow",
    credit: "NPS photo by Jasmine Horn, Mount Rainier National Park",
    creditUrl: "https://www.flickr.com/photos/mountrainiernps/6997737191",
    ...BY2,
  },
  {
    src: "https://live.staticflickr.com/8274/8938047218_61c5afc754_b.jpg",
    alt: "A wildflower meadow",
    title: "Wildflower Meadow",
    credit: "Jean Jones",
    creditUrl: "https://www.flickr.com/photos/flamingparrot/8938047218",
    ...BY2,
  },
  {
    src: "https://live.staticflickr.com/5799/23417781002_260e41b697_b.jpg",
    alt: "A wildflower meadow on the Olympic Peninsula",
    title: "Wildflower Meadow on the Peninsula-Olympic",
    credit: "U.S. Forest Service, Pacific Northwest Region",
    creditUrl: "https://www.flickr.com/photos/forestservicenw/23417781002",
    ...PUBLIC,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-11/IMG_0756%281%29.jpg?itok=fkM2O7Em",
    alt: "Steam rising from Lower Red Rock Lake after sunrise, with mountains in the background",
    title: "October Morning on Lower Red Rock Lake",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/october-morning-lower-red-rock-lake",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2022-02/IMG_7307.JPG?itok=QrMhqzLc",
    alt: "Yellow goldenrod flowers against green conifers, a gray mountain, and clear blue skies",
    title: "Remote Refuge Paradise",
    credit: "Jenn Majkowski, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/remote-refuge-paradise",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-11/IMG_9970%281%29.jpg?itok=Lrt7GhvT",
    alt: "Golden aspen trees at the base of the Centennial Mountains under clear skies",
    title: "Refuge Fall Colors",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/refuge-fall-colors",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2022-09/moosehorn.png?itok=4dFr5yHF",
    alt: "A roaring stream flowing through a forest in fall colors",
    title: "Moosehorn NWR",
    credit: "Keith Ramos, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/moosehorn-nwr",
    ...GOV,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/2482/75331_0192_RedRiverGorgeCliffs.jpg",
    alt: "Golden cliffs of the Red River Gorge above forest just beginning to turn for autumn, in Daniel Boone National Forest, Kentucky",
    title: "Cliffs of the Red River Gorge",
    credit: "A. E. Crane, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/75331",
    ...PUBLIC,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/2482/75282_0194_SkyBridgeTrailInFall.jpg",
    alt: "Fiery red hardwood trees along the trail to Sky Bridge in the Red River Gorge, Kentucky",
    title: "Fall on Sky Bridge Trail",
    credit: "A. E. Crane, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/75282",
    ...PUBLIC,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/2482/75330_0190_ViewFromGeologicalOverlookOnSkyBridgeRoad.jpg",
    alt: "Forested ridges and gorges seen from a geological overlook on the road to Sky Bridge, Red River Gorge, Kentucky",
    title: "View from Geological Overlook",
    credit: "A. E. Crane, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/75330",
    ...PUBLIC,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/2049/71134_IMG_0272.jpg",
    alt: "Cows grazing in a mountain pasture, with trees stretching down from the mountains",
    title: "Mountain Pastures",
    credit: "Tony Varilone, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/71134",
    ...PUBLIC,
  },
  {
    src: "https://www.ars.usda.gov/ARSUserFiles/oc/images/photos/featuredphoto/dec20/D4284-8L.jpg",
    alt: "Cattle grazing at sunrise at the U.S. Meat Animal Research Center in Nebraska",
    title: "Cattle at sunrise",
    credit: "Steve Ausmus, USDA Agricultural Research Service",
    creditUrl: "https://www.ars.usda.gov/oc/images/photos/featuredphoto/dec20/marc/",
    ...PUBLIC,
  },
  {
    src: "https://www.nasa.gov/wp-content/uploads/2026/08/30dor-crop.jpg",
    alt: "The Tarantula Nebula, a glowing honeycomb of gas, dust and thousands of young stars in a neighboring galaxy, seen by three space telescopes",
    title: "Colorful Collage of Tarantula Nebula",
    credit: "NASA, Chandra X-ray Observatory, James Webb Space Telescope and Hubble Space Telescope",
    creditUrl: "https://www.nasa.gov/image-article/colorful-collage-of-tarantula-nebula/",
    ...GOV,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/f2f14d38-726f-4e67-9a0d-225e5ae593c9/proxymdres.jpg",
    alt: "The glow of the Milky Way behind the dark outline of a mountain range at Big Bend National Park, Texas",
    title: "Milky Way Over Panther Junction",
    credit: "NPS / L. Bartsch, Big Bend National Park",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/f2f14d38-726f-4e67-9a0d-225e5ae593c9",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/8ED40AA1-1DD8-B71B-0BC2203711F4000B/proxyhires.jpg",
    alt: "The Milky Way stretching across the night sky above dark hills and cliffs at Harpers Corner trailhead, Dinosaur National Monument, Utah",
    title: "Night Sky over Harpers Corner trailhead",
    credit: "Jake Holgerson, National Park Service, Dinosaur National Monument",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/8ed40aa1-1dd8-b71b-0bc2-203711f4000b",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/a2b4437b-e34c-4c8e-badc-4451975bfd2b/proxymdres.jpg",
    alt: "The Milky Way spreading across the night sky with stars all around it, seen from Buck Canyon Overlook in Canyonlands National Park, Utah",
    title: "Milky Way at Buck Canyon",
    credit: "NPS / Rhodes Smartt, Canyonlands National Park",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/a2b4437b-e34c-4c8e-badc-4451975bfd2b",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/656a6fb8-45ee-4617-a94f-26eac5e858c5/proxymdres.jpg",
    alt: "Sunrise turning clouds and snowy mountains of the Fairweather Range shades of pink and orange, seen from Gustavus, Alaska",
    title: "Fairweather Range Sunrise",
    credit: "Sean Tevebaugh, National Park Service, Glacier Bay National Park",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/656a6fb8-45ee-4617-a94f-26eac5e858c5",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/a11ac77b-6b0d-4416-9861-3d3e49355c01/proxymdres.jpg",
    alt: "Sunlight giving a pink glow to the snow-covered peaks of the Absaroka Range above Lamar Valley, Yellowstone National Park",
    title: "Absaroka Range with Alpenglow",
    credit: "NPS / Neal Herbert, Yellowstone National Park",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/a11ac77b-6b0d-4416-9861-3d3e49355c01",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/GetAsset/e0dcf102-1876-4a62-ac67-4fd3e55b2090/proxymdres.jpg",
    alt: "A sky tinged yellow, pink and blue over snowy mountains on the winter solstice at Denali National Park, Alaska",
    title: "Sunrise on the Winter Solstice",
    credit: "NPS Photo / Dan Irelan, Denali National Park",
    creditUrl: "https://npgallery.nps.gov/AssetDetail/e0dcf102-1876-4a62-ac67-4fd3e55b2090",
    ...PUBLIC,
  },
  {
    src: "https://www.nps.gov/npgallery/GetAsset/2a9167cb-7de5-481e-8de3-b763bb9bd640/original.jpg",
    alt: "The rising sun lighting the distant Panamint Mountains while the striped yellow and brown badlands of Zabriskie Point remain in shade, Death Valley National Park",
    title: "Zabriskie Sunrise",
    credit: "NPS / Kurt Moses, Death Valley National Park",
    creditUrl: "https://www.nps.gov/npgallery/AssetDetail/2a9167cb-7de5-481e-8de3-b763bb9bd640",
    ...PUBLIC,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/13793/64315_FarmBarnAndHorsesNearyByway-02_m.jpg",
    alt: "Horses grazing in a fenced green pasture next to a red barn and a white house on a farm in Ohio's Amish country",
    title: "Grazing on a Farm near the Amish Country Byway",
    credit: "S. Clyde, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/64315",
    ...PUBLIC,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/2240/66544_4316_Farm_m.jpg",
    alt: "Farms and fields waiting to be plowed for spring planting along the Historic Bluff Country Scenic Byway in Minnesota",
    title: "Farm and Fields",
    credit: "A. E. Crane, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/66544",
    ...PUBLIC,
  },
  {
    src: "https://www.nps.gov/common/uploads/cropped_image/primary/BB23ABED-A875-FAC6-0EEAF02A6875BE25.jpg?width=1600&quality=90&mode=crop",
    alt: "The white frame Primitive Baptist Church, built in 1887, in Cades Cove, Great Smoky Mountains National Park",
    title: "Primitive Baptist Church, Cades Cove",
    credit: "NPS Photo, Great Smoky Mountains National Park",
    creditUrl: "https://www.nps.gov/places/primitive-baptist-church.htm",
    ...GOV,
  },
  {
    src: "https://fhwaapps.fhwa.dot.gov/bywaysp/uploads/asset_files/16406/67911_DSC_3957m_m.jpg",
    alt: "Clouds forming endless patterns in the sky above North Dakota fields near the Sheyenne River Valley",
    title: "Prairie and Farmland of the Sheyenne River Valley",
    credit: "Mat Leffler-Schulman, America's Byways (Federal Highway Administration)",
    creditUrl: "https://fhwaapps.fhwa.dot.gov/bywaysp/photos/67911",
    ...PUBLIC,
  },
  {
    src: "https://npgallery.nps.gov/NTS/GetAsset/46a73fdf-479c-4f08-93b9-2c8211b95d60/proxymdres.jpg",
    alt: "Storm clouds forming over the Mississippi River at New Madrid, Missouri",
    title: "Storm clouds over the Mississippi River",
    credit: "National Trails Office, National Park Service",
    creditUrl: "https://npgallery.nps.gov/NTS/AssetDetail/46a73fdf-479c-4f08-93b9-2c8211b95d60",
    ...PUBLIC,
  },
  {
    src: "https://www.nps.gov/npgallery/GetAsset/C12D869B-155D-451F-675529E87A8B5B6F/proxyhires.jpg",
    alt: "Clouds gathering over a ridge, seen looking west from the grasslands at Coronado National Memorial, Arizona",
    title: "Clouds Over the Mountains",
    credit: "NPS Photo / Katy Hooper, Coronado National Memorial",
    creditUrl: "https://www.nps.gov/npgallery/AssetDetail/c12d869b-155d-451f-6755-29e87a8b5b6f",
    ...PUBLIC,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-12/IMG_6458.JPG?itok=nAQXCDm3",
    alt: "Sunrise over a mountain forest of conifer trees at Red Rock Lakes National Wildlife Refuge, Montana",
    title: "Early September Sunrise",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/early-september-sunrise",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-11/IMG_7102%281%29.jpg?itok=vUYkeSkC",
    alt: "A brilliant orange sunrise on an early winter morning over Red Rock Lakes National Wildlife Refuge, Montana",
    title: "Orange-rise",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/orange-rise",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-11/IMG_6769%281%29.jpg?itok=kkZwfc9n",
    alt: "A bright yellow winter sunrise about to crest the mountains and spill onto a snowy valley floor at Red Rock Lakes National Wildlife Refuge",
    title: "Yellow-rise",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/yellow-rise",
    ...GOV,
  },
  {
    src: "https://www.fws.gov/sites/default/files/styles/max_1300x1300/public/2021-11/IMG_9766%281%29.jpg?itok=Mkua0bD5",
    alt: "An early autumn sunrise bathing the landscape in warm yellow light, with the Centennial Mountains in the background at Red Rock Lakes National Wildlife Refuge",
    title: "Centennial Mountains at sunrise",
    credit: "Cortez Rohr, U.S. Fish & Wildlife Service",
    creditUrl: "https://www.fws.gov/media/centennial-mountains-sunrise-red-rock-lakes-refuge",
    ...GOV,
  },
];
