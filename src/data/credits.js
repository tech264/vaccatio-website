/* Photo and video credits. Delete entries when you replace the stand-in photos
   with your own; delete the whole Credits page when none are left. */
const CC = {
  by4: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0'],
  bysa4: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'],
  bysa3: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0'],
  by2: ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0'],
  by3: ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0'],
  bysa2: ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0'],
  cc0: ['CC0', 'http://creativecommons.org/publicdomain/zero/1.0/deed.en'],
  pd: ['Public domain', 'https://creativecommons.org/publicdomain/mark/1.0/'],
}
const w = (file, by, lic) => ({
  title: file,
  href: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
  by,
  licence: CC[lic][0],
  licenceHref: CC[lic][1],
})

export const wikimedia = [
  w('Orbán Viktor - CPAC Hungary 2024 (4).jpg', 'Elekes Andor', 'by4'),
  w('Outreachy organizers celebrate 1,000 interns at FOSDEM 2024 01.jpg', 'Jwf', 'bysa4'),
  w('Russian passport with stamps.jpg', 'ChelizTolyattida', 'cc0'),
  w('Paris - The Eiffel Tower in spring - 2307.jpg', 'Jorge Royan', 'bysa3'),
  w('Village and Alps, Bernese Oberland, Switzerland-LCCN2001702412.jpg', 'Photochrom Print Collection', 'pd'),
  w('Fish cooked in banana leaf.JPG', 'Ravirajdayal', 'bysa4'),
  w('MESAP - hala.jpg', 'Silverije', 'bysa4'),
  w('Beach at Medhufushi Island Resort in the Maldives3.jpg', 'Priyaflorenceshah', 'bysa4'),
  w('University of Applied Sciences Europe - Campus Berlin.jpg', 'Jacob Ferguson', 'bysa4'),
  w('Tour Saint-Jacques au crépuscule.jpg', 'Fabien Barrau', 'bysa4'),
  w('Swiss Alps Sheep.jpg', 'Elena Capelli', 'bysa4'),
  w('Cafe in Paris - 001.jpg', 'Nicolas Vigier', 'cc0'),
  w('Departures board at Canberra Airport February 2020.jpg', 'Nick-D', 'bysa4'),
  w('DubaiCreek-BurjDubai-July2012-01.JPG', 'Rehman Abubakr', 'bysa4'),
  w('Rice terrace of Tegallalan 200507-2.jpg', 'Unknown author', 'bysa3'),
  w('Little Island in the Ko Phi Phi.jpg', 'Federico Mazzini', 'bysa4'),
  w('Balloons Rise at Dawn - Goreme - Cappadocia - Turkey - 01 (5761553806).jpg', 'Adam Jones', 'bysa2'),
  w('Lake Kawaguchiko Sakura Mount Fuji 4.JPG', 'Midori', 'by3'),
  w('Oia Santorini 2023.jpg', 'Skigo Wedding Stories', 'by4'),
  w('Hotel Marina Bay Sands, Marina Bay, Singapur, 2023-08-17, DD 73-75 HDR.jpg', 'Diego Delso', 'bysa4'),
]

export const pexelsVideo = [
  ['Nigeen Lake', 'https://www.pexels.com/video/shikara-boats-in-nigeen-lake-with-houseboat-19175372/'],
  ['autumn bridge', 'https://www.pexels.com/video/autumn-scene-of-bridge-and-river-in-kashmir-34738616/'],
  ['Gulmarg', 'https://www.pexels.com/video/drown-footage-of-a-ski-resort-in-gulmarg-10760774/'],
  ['valley', 'https://www.pexels.com/video/scenic-view-of-lush-valley-in-kashmir-33333520/'],
  ['Dal Lake', 'https://www.pexels.com/video/in-the-heart-of-kashmir-where-snow-covered-mountains-and-dal-lake-meet-nature-s-beauty-sings-in-harmony-26244070/'],
]

export const pexelsPhotos = [
  ['trade fair', 'https://www.pexels.com/photo/33447953/'],
  ['university', 'https://www.pexels.com/photo/7972556/'],
  ['food stall', 'https://www.pexels.com/photo/28074076/'],
  ['speaker', 'https://www.pexels.com/photo/28295875/'],
  ['doctor presenting', 'https://www.pexels.com/photo/23625642/'],
  ['lagoon', 'https://www.pexels.com/photo/18558249/'],
]
