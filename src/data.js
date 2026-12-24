export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
const P = ['1600596542815-ffad4c1539a9','1613490493576-7fde63acd811','1600585154340-be6161a56a0c','1545324418-cc1a3fa10c00','1600607687939-ce8a6c25118c','1512917774080-9991f1c4c750','1486406146926-c627a92ad1ab','1502672260266-1c1ef2d93688']
export const photos = P
// id, name, location, type, price, beds, baths, area m², photo, listed
export const properties = [
 ['casa-meridian','Casa Meridian','Lake Como, Italy','Villa',4850000,5,6,620,0,'2026-11-02','A stepped stone house that follows the slope down to the water.'],
 ['the-salt-house','The Salt House','Comporta, Portugal','Villa',2900000,4,4,410,1,'2026-12-05','Low white volumes around a long pool, open to the dunes.'],
 ['hollow-oak','Hollow Oak Estate','Cotswolds, England','Estate',7200000,7,7,1150,2,'2026-09-18','A restored country seat with a glazed garden wing and mature grounds.'],
 ['marlowe-residences','Marlowe Residence 12','Copenhagen, Denmark','Apartment',1350000,2,2,145,3,'2026-12-12','A corner apartment with harbour light on two sides.'],
 ['atrium-loft','The Atrium Loft','Lisbon, Portugal','Apartment',980000,3,2,180,4,'2026-10-21','Double-height living beneath original timber beams.'],
 ['cliff-pavilion','Cliff Pavilion','Mallorca, Spain','Estate',5600000,6,5,780,5,'2026-08-30','Glass pavilions set into the headland above a private cove.'],
 ['foundry-nine','Foundry Nine','Rotterdam, Netherlands','Commercial',3400000,0,4,960,6,'2026-11-25','Flexible studio floors in a glass tower beside the river.'],
].map(([id,name,location,type,price,beds,baths,area,p,listed,text]) => ({id,name,location,type,price,beds,baths,area,listed,text,
  gallery:[P[p],P[4],P[7],P[(p+1)%6]]}))
export const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
export const categories = [['Villa','Luxury villas',1],['Apartment','Contemporary apartments',7],['Estate','Exclusive estates',5],['Commercial','Commercial spaces',6]]
export const articles = [
 ['Architecture','12 December 2026','The quiet return of natural stone',2,'Stone ages well, holds heat and ties a house to its ground. Ask where it was quarried and how it is sealed before you buy.'],
 ['Buying','28 November 2026','Reading a floor plan like an architect',4,'Follow the daylight and the daily route from door to kitchen to bed. Wasted corridor shows up quickly once you trace it.'],
 ['Interiors','9 November 2026','Rooms that leave space for living',7,'Fewer, larger pieces calm a room. Keep one wall bare and let the window be the picture.'],
]
