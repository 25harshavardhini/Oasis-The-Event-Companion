import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting multi-venue seed for Oasis Event Companion...')

  // ─────────────────────────────────────────────────────────────────────────────
  // CLEANUP: Delete all existing data in order of dependencies
  // ─────────────────────────────────────────────────────────────────────────────
  console.log('🧹 Clearing existing data...')
  await prisma.alert.deleteMany()
  await prisma.queue.deleteMany()
  await prisma.gate.deleteMany()
  await prisma.zone.deleteMany()
  await prisma.venue.deleteMany()
  console.log('✅ All old data cleared.')

  // ─────────────────────────────────────────────────────────────────────────────
  // VENUE 1: Phoenix Palassio Mall, Lucknow
  // ─────────────────────────────────────────────────────────────────────────────
  console.log('🏢 Seeding Phoenix Palassio Mall, Lucknow...')
  const palassio = await prisma.venue.create({
    data: {
      id: 'phoenix-palassio-lucknow',
      name: 'Phoenix Palassio Mall, Lucknow',
      phase: 'PEAK_HOURS',
    }
  })

  await prisma.gate.createMany({
    data: [
      { venueId: palassio.id, name: 'Main Grand Entrance (North)', status: 'open', estimatedWaitMin: 2, distanceMeters: 80 },
      { venueId: palassio.id, name: 'International Boulevard Gate (Ground)', status: 'open', estimatedWaitMin: 5, distanceMeters: 150 },
      { venueId: palassio.id, name: 'Basement In-Gate (Parking Level B1)', status: 'open', estimatedWaitMin: 3, distanceMeters: 200 },
      { venueId: palassio.id, name: 'Basement In-Gate (Parking Level B2)', status: 'restricted', estimatedWaitMin: 12, distanceMeters: 250 },
      { venueId: palassio.id, name: 'Metro Link Access Gate (East Wing)', status: 'open', estimatedWaitMin: 1, distanceMeters: 350 },
      { venueId: palassio.id, name: 'Service Entry (Deliveries & Staff)', status: 'open', estimatedWaitMin: 0, distanceMeters: 500 },
      { venueId: palassio.id, name: 'South Wing Entry (Food Court Level)', status: 'open', estimatedWaitMin: 4, distanceMeters: 180 },
      { venueId: palassio.id, name: 'PVR Multiplex Entry (5th Floor Dedicated)', status: 'open', estimatedWaitMin: 6, distanceMeters: 420 },
      { venueId: palassio.id, name: 'Valet Drop-Off Point (Main Porch)', status: 'open', estimatedWaitMin: 2, distanceMeters: 60 },
      { venueId: palassio.id, name: 'Emergency & Fire Exit (West Wing)', status: 'restricted', estimatedWaitMin: 0, distanceMeters: 300 },
    ]
  })

  await prisma.zone.createMany({
    data: [
      { venueId: palassio.id, name: 'Market Place (Lower Ground - Home & Convenience)', areaSqM: 8000, peopleCount: 4200, densityScore: 0.525, densityBand: 'low' },
      { venueId: palassio.id, name: 'International Boulevard (G & 1st Floor - Global Brands)', areaSqM: 12000, peopleCount: 18000, densityScore: 1.5, densityBand: 'moderate' },
      { venueId: palassio.id, name: 'The High Street (2nd Floor - Ethnic & Bridal Wear)', areaSqM: 9000, peopleCount: 8100, densityScore: 0.9, densityBand: 'low' },
      { venueId: palassio.id, name: 'Family World (3rd Floor - Kids & Dining)', areaSqM: 10000, peopleCount: 24000, densityScore: 2.4, densityBand: 'moderate' },
      { venueId: palassio.id, name: 'Leisure Land (4th & 5th Floor - Entertainment & PVR)', areaSqM: 14000, peopleCount: 39200, densityScore: 2.8, densityBand: 'high' },
    ]
  })

  await prisma.queue.createMany({
    data: [
      { venueId: palassio.id, name: 'Concierge Desk (Ground Floor, Main Atrium)', category: 'restroom', estimatedWaitMin: 5, distanceMeters: 90 },
      { venueId: palassio.id, name: 'EAT Food Court (3rd Floor)', category: 'food', estimatedWaitMin: 18, distanceMeters: 320 },
      { venueId: palassio.id, name: 'Baby Care / Diaper Changing Rooms (3rd Floor)', category: 'restroom', estimatedWaitMin: 8, distanceMeters: 340 },
      { venueId: palassio.id, name: 'First Aid & Emergency Response (Ground, East Wing)', category: 'restroom', estimatedWaitMin: 2, distanceMeters: 180 },
      { venueId: palassio.id, name: 'Valet Parking & Car Wash (Main Porch)', category: 'merch', estimatedWaitMin: 25, distanceMeters: 60 },
      { venueId: palassio.id, name: 'Lost & Found Desk (Security Office, Basement)', category: 'restroom', estimatedWaitMin: 4, distanceMeters: 220 },
    ]
  })

  await prisma.alert.createMany({
    data: [
      { venueId: palassio.id, severity: 'actionable', title: 'Leisure Land Congestion', message: 'High footfall at PVR Multiplex level. Recommend using dedicated 5th Floor entry gate.', isActive: true },
      { venueId: palassio.id, severity: 'info', title: 'Basement B2 Restricted', message: 'Basement Level B2 is at capacity. Please use B1 parking or Valet services.', isActive: true },
    ]
  })

  // ─────────────────────────────────────────────────────────────────────────────
  // VENUE 2: Phoenix Mall, Greater Noida West
  // ─────────────────────────────────────────────────────────────────────────────
  console.log('🏬 Seeding Phoenix Mall, Greater Noida West...')
  const greaterNoida = await prisma.venue.create({
    data: {
      id: 'phoenix-mall-greater-noida',
      name: 'Phoenix Mall, Greater Noida West',
      phase: 'PRE_EVENT',
    }
  })

  await prisma.gate.createMany({
    data: [
      { venueId: greaterNoida.id, name: 'Main Commercial Entry (Sector 1, Main Road)', status: 'open', estimatedWaitMin: 3, distanceMeters: 100 },
      { venueId: greaterNoida.id, name: 'Service & Office Tower Entry (Corporate Suites)', status: 'open', estimatedWaitMin: 1, distanceMeters: 250 },
    ]
  })

  await prisma.zone.createMany({
    data: [
      { venueId: greaterNoida.id, name: 'Retail Boulevard (Ground Floor - National & International Brands)', areaSqM: 15000, peopleCount: 11250, densityScore: 0.75, densityBand: 'low' },
      { venueId: greaterNoida.id, name: 'Entertainment & Food Zone (Upper Levels - Food Court & Leisure)', areaSqM: 10000, peopleCount: 13000, densityScore: 1.3, densityBand: 'moderate' },
    ]
  })

  await prisma.queue.createMany({
    data: [
      { venueId: greaterNoida.id, name: 'Central Food Court (Multi-Cuisine)', category: 'food', estimatedWaitMin: 12, distanceMeters: 200 },
      { venueId: greaterNoida.id, name: 'Bank & ATM Kiosks (Ground Floor, Near Entry)', category: 'merch', estimatedWaitMin: 6, distanceMeters: 80 },
      { venueId: greaterNoida.id, name: 'Public Restrooms (Retail Level)', category: 'restroom', estimatedWaitMin: 3, distanceMeters: 150 },
      { venueId: greaterNoida.id, name: 'Customer Help Desk / Security (Main Atrium)', category: 'restroom', estimatedWaitMin: 2, distanceMeters: 110 },
    ]
  })

  // ─────────────────────────────────────────────────────────────────────────────
  // VENUE 3: Narendra Modi Stadium, Ahmedabad
  // ─────────────────────────────────────────────────────────────────────────────
  console.log('🏟️ Seeding Narendra Modi Stadium, Ahmedabad...')
  const modiStadium = await prisma.venue.create({
    data: {
      id: 'narendra-modi-stadium-ahmedabad',
      name: 'Narendra Modi Stadium, Ahmedabad',
      phase: 'MATCH_IN_PROGRESS',
    }
  })

  await prisma.gate.createMany({
    data: [
      { venueId: modiStadium.id, name: 'Gate 1 – Motera Road (Primary Public Entry)', status: 'restricted', estimatedWaitMin: 22, distanceMeters: 300 },
      { venueId: modiStadium.id, name: 'Gate 2 – Wyndham Side (Secondary Visitor Entry)', status: 'open', estimatedWaitMin: 8, distanceMeters: 520 },
      { venueId: modiStadium.id, name: 'Metro Entry Gate (Motera Metro Station Direct)', status: 'open', estimatedWaitMin: 4, distanceMeters: 200 },
      { venueId: modiStadium.id, name: 'Northwest Entry (High-Volume Vehicular Access)', status: 'open', estimatedWaitMin: 14, distanceMeters: 650 },
    ]
  })

  await prisma.zone.createMany({
    data: [
      { venueId: modiStadium.id, name: 'Adani Pavilion (West) – 20+ AC Corporate Boxes & Dressing Rooms', areaSqM: 6000, peopleCount: 4800, densityScore: 0.8, densityBand: 'low' },
      { venueId: modiStadium.id, name: 'North & South Pavilions – General Spectator Stands', areaSqM: 40000, peopleCount: 92000, densityScore: 2.3, densityBand: 'moderate' },
      { venueId: modiStadium.id, name: 'Sports Enclave Area – Olympic Pool, Academy & Practice Grounds', areaSqM: 25000, peopleCount: 5000, densityScore: 0.2, densityBand: 'low' },
    ]
  })

  await prisma.queue.createMany({
    data: [
      { venueId: modiStadium.id, name: 'Spectator Stand Food Courts (All Stands)', category: 'food', estimatedWaitMin: 16, distanceMeters: 120 },
      { venueId: modiStadium.id, name: 'Modi Parking Area (3,000 Cars / 10,000 Two-Wheelers)', category: 'merch', estimatedWaitMin: 30, distanceMeters: 800 },
      { venueId: modiStadium.id, name: 'Clubhouse – 55 Rooms (Elite Member Services)', category: 'merch', estimatedWaitMin: 5, distanceMeters: 400 },
      { venueId: modiStadium.id, name: 'Indoor Cricket Academy (40-Athlete Dormitory)', category: 'merch', estimatedWaitMin: 0, distanceMeters: 900 },
    ]
  })

  await prisma.alert.createMany({
    data: [
      { venueId: modiStadium.id, severity: 'critical', title: 'Gate 1 Congestion Warning', message: 'Motera Road Gate 1 is severely congested. All attendees are advised to use Metro Entry Gate or Gate 2 via Wyndham Side.', isActive: true },
      { venueId: modiStadium.id, severity: 'actionable', title: 'Parking Area Filling Fast', message: 'Modi Parking is 85% capacity. Arrive early or use public transit via Motera Metro.', isActive: true },
    ]
  })

  // ─────────────────────────────────────────────────────────────────────────────
  // VENUE 4: Wankhede Stadium, Mumbai
  // ─────────────────────────────────────────────────────────────────────────────
  console.log('🏏 Seeding Wankhede Stadium, Mumbai...')
  const wankhede = await prisma.venue.create({
    data: {
      id: 'wankhede-stadium-mumbai',
      name: 'Wankhede Stadium, Mumbai',
      phase: 'PRE_EVENT',
    }
  })

  await prisma.gate.createMany({
    data: [
      { venueId: wankhede.id, name: 'Marine Drive Gate 4 – North Stand Entry', status: 'open', estimatedWaitMin: 9, distanceMeters: 180 },
      { venueId: wankhede.id, name: 'Marine Drive Gate 5 – Sachin Tendulkar Stand', status: 'open', estimatedWaitMin: 11, distanceMeters: 210 },
      { venueId: wankhede.id, name: 'Polly Umrigar Gate – Primary Landmark Entrance', status: 'open', estimatedWaitMin: 7, distanceMeters: 120 },
      { venueId: wankhede.id, name: 'Vinoo Mankad Gate – Historic Named Entrance', status: 'open', estimatedWaitMin: 6, distanceMeters: 140 },
      { venueId: wankhede.id, name: 'Churchgate Side Entry – MCA Box Office & Ticket Collection', status: 'restricted', estimatedWaitMin: 20, distanceMeters: 90 },
    ]
  })

  await prisma.zone.createMany({
    data: [
      { venueId: wankhede.id, name: 'North & South Stands – High-Capacity General Viewing (20 Elevators)', areaSqM: 18000, peopleCount: 41400, densityScore: 2.3, densityBand: 'moderate' },
      { venueId: wankhede.id, name: 'Pavilion Ends – Garware & Tata (Corporate Boxes & VVIP)', areaSqM: 5000, peopleCount: 3500, densityScore: 0.7, densityBand: 'low' },
    ]
  })

  await prisma.queue.createMany({
    data: [
      { venueId: wankhede.id, name: 'Vijay Manjrekar Dressing Room (Elite Player Facility)', category: 'merch', estimatedWaitMin: 0, distanceMeters: 350 },
      { venueId: wankhede.id, name: 'Hospitality & Drinking Water Counters (All Stands)', category: 'food', estimatedWaitMin: 7, distanceMeters: 80 },
      { venueId: wankhede.id, name: 'Media Center & Conference Rooms (Press Facilities)', category: 'merch', estimatedWaitMin: 3, distanceMeters: 280 },
      { venueId: wankhede.id, name: 'MCA Box Office (Ticket Issues & Physical Collection)', category: 'merch', estimatedWaitMin: 18, distanceMeters: 90 },
    ]
  })

  await prisma.alert.createMany({
    data: [
      { venueId: wankhede.id, severity: 'actionable', title: 'Churchgate Gate Restricted', message: 'Churchgate Side Entry is heavily congested due to MCA Box Office crowd. Use Polly Umrigar or Vinoo Mankad Gates for faster entry.', isActive: true },
    ]
  })

  console.log('')
  console.log('✅ ════════════════════════════════════════════════════════')
  console.log('   SEED COMPLETE! 4 Venues are now live in your database.')
  console.log('════════════════════════════════════════════════════════════')
  console.log('   1. Phoenix Palassio Mall, Lucknow')
  console.log('   2. Phoenix Mall, Greater Noida West')
  console.log('   3. Narendra Modi Stadium, Ahmedabad')
  console.log('   4. Wankhede Stadium, Mumbai')
  console.log('════════════════════════════════════════════════════════════')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
