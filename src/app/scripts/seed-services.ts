#!/usr/bin/env tsx
// Usage: npx tsx scripts/seed-services.ts

import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

const categories = [
  {
    name: 'Renovation',
    description: 'Complete home and room renovations',
    icon: '🏠',
    color: '#8B5CF6', // Purple
    services: [
      { name: 'Bathroom Renovation', description: 'Complete bathroom remodel including tiling, fixtures, and plumbing', basePrice: 8500, unitType: 'fixed', minPrice: 5000, maxPrice: 25000, estimatedTime: '2-3 weeks', defaultScope: 'Complete bathroom renovation including demolition, waterproofing, tiling, plumbing fixtures, lighting, and finishing. Includes materials and labor.' },
      { name: 'Kitchen Renovation', description: 'Kitchen cabinet installation and countertop replacement', basePrice: 12000, unitType: 'fixed', minPrice: 8000, maxPrice: 35000, estimatedTime: '3-4 weeks', defaultScope: 'Kitchen renovation including cabinet installation, countertop replacement, backsplash, plumbing, and electrical work.' },
      { name: 'Basement Finishing', description: 'Turn unfinished basement into livable space', basePrice: 15000, unitType: 'fixed', minPrice: 10000, maxPrice: 40000, estimatedTime: '4-6 weeks', defaultScope: 'Basement finishing including framing, insulation, drywall, electrical, plumbing, and flooring installation.' },
      { name: 'Room Addition', description: 'Add new room to existing structure', basePrice: 25000, unitType: 'fixed', minPrice: 15000, maxPrice: 60000, estimatedTime: '6-8 weeks', defaultScope: 'Room addition including foundation work, framing, roofing, exterior finishing, and interior completion.' },
      { name: 'Deck Construction', description: 'Build or replace outdoor deck', basePrice: 6500, unitType: 'fixed', minPrice: 3000, maxPrice: 20000, estimatedTime: '1-2 weeks', defaultScope: 'Deck construction including materials, framing, decking, railing, and stairs installation.' },
      { name: 'Flooring Installation', description: 'Hardwood, laminate, or tile flooring', basePrice: 3500, unitType: 'per_sqft', minPrice: 2000, maxPrice: 15000, estimatedTime: '3-5 days', defaultScope: 'Flooring installation including removal of old flooring, subfloor preparation, and installation of new flooring material.' },
      { name: 'Window Replacement', description: 'Replace old windows with energy efficient ones', basePrice: 600, unitType: 'per_unit', minPrice: 400, maxPrice: 1200, estimatedTime: '1-2 days per window', defaultScope: 'Window replacement including removal of old windows, installation of new energy-efficient windows, and sealing.' },
      { name: 'Siding Replacement', description: 'Install new exterior siding', basePrice: 12000, unitType: 'fixed', minPrice: 8000, maxPrice: 25000, estimatedTime: '2-3 weeks', defaultScope: 'Siding replacement including removal of old siding, installation of new siding material, and trim work.' },
      { name: 'Roof Replacement', description: 'Complete roof tear-off and replacement', basePrice: 8000, unitType: 'fixed', minPrice: 5000, maxPrice: 30000, estimatedTime: '3-5 days', defaultScope: 'Roof replacement including tear-off of old roofing, installation of new underlayment and shingles, and cleanup.' },
      { name: 'Garage Conversion', description: 'Convert garage to living space', basePrice: 10000, unitType: 'fixed', minPrice: 7000, maxPrice: 25000, estimatedTime: '3-4 weeks', defaultScope: 'Garage conversion including insulation, drywall, electrical, flooring, and climate control installation.' },
    ]
  },
  {
    name: 'Repair',
    description: 'Fix and restore damaged areas',
    icon: '🔧',
    color: '#EF4444', // Red
    services: [
      { name: 'Drywall Repair', description: 'Fix holes and damage in drywall', basePrice: 300, unitType: 'fixed', minPrice: 150, maxPrice: 800, estimatedTime: '1-2 days', defaultScope: 'Drywall repair including patching, sanding, and painting to match existing walls.' },
      { name: 'Plumbing Repair', description: 'Fix leaks and pipe issues', basePrice: 250, unitType: 'hourly', minPrice: 150, maxPrice: 1000, estimatedTime: '2-4 hours', defaultScope: 'Plumbing repair including diagnosis, parts replacement, and testing of repaired system.' },
      { name: 'Electrical Repair', description: 'Fix wiring and outlet problems', basePrice: 200, unitType: 'hourly', minPrice: 125, maxPrice: 750, estimatedTime: '2-4 hours', defaultScope: 'Electrical repair including diagnosis, replacement of faulty components, and safety testing.' },
      { name: 'Roof Repair', description: 'Fix leaks and damaged shingles', basePrice: 450, unitType: 'fixed', minPrice: 250, maxPrice: 1500, estimatedTime: '1 day', defaultScope: 'Roof repair including leak detection, replacement of damaged shingles, and sealing.' },
      { name: 'Foundation Repair', description: 'Fix cracks and structural issues', basePrice: 2000, unitType: 'fixed', minPrice: 1000, maxPrice: 10000, estimatedTime: '3-5 days', defaultScope: 'Foundation repair including crack sealing, waterproofing, and structural reinforcement as needed.' },
      { name: 'Appliance Repair', description: 'Fix malfunctioning appliances', basePrice: 150, unitType: 'hourly', minPrice: 100, maxPrice: 500, estimatedTime: '1-3 hours', defaultScope: 'Appliance repair including diagnosis, parts replacement, and testing of repaired appliance.' },
      { name: 'Door Repair', description: 'Fix sticking or damaged doors', basePrice: 175, unitType: 'fixed', minPrice: 100, maxPrice: 400, estimatedTime: '2-3 hours', defaultScope: 'Door repair including adjustment, hardware replacement, and alignment correction.' },
      { name: 'Window Repair', description: 'Fix broken windows and mechanisms', basePrice: 200, unitType: 'fixed', minPrice: 125, maxPrice: 600, estimatedTime: '2-4 hours', defaultScope: 'Window repair including glass replacement, hardware repair, and sealing.' },
      { name: 'Deck Repair', description: 'Fix damaged deck boards and railings', basePrice: 800, unitType: 'fixed', minPrice: 400, maxPrice: 2000, estimatedTime: '1-2 days', defaultScope: 'Deck repair including replacement of damaged boards, reinforcement of structure, and sealing.' },
      { name: 'Gutter Repair', description: 'Fix leaking or damaged gutters', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 1000, estimatedTime: '1 day', defaultScope: 'Gutter repair including cleaning, sealing leaks, and re-securing gutter system.' },
    ]
  },
  {
    name: 'Maintenance',
    description: 'Regular upkeep and preventive care',
    icon: '🛠️',
    color: '#F59E0B', // Amber
    services: [
      { name: 'HVAC Maintenance', description: 'Heating and cooling system tune-up', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 400, estimatedTime: '2-3 hours', defaultScope: 'HVAC maintenance including filter replacement, system cleaning, and performance testing.' },
      { name: 'Gutter Cleaning', description: 'Clear debris from gutters and downspouts', basePrice: 175, unitType: 'fixed', minPrice: 125, maxPrice: 350, estimatedTime: '2-4 hours', defaultScope: 'Gutter cleaning including removal of debris, flushing of downspouts, and inspection for damage.' },
      { name: 'Power Washing', description: 'Exterior cleaning of house and driveway', basePrice: 350, unitType: 'fixed', minPrice: 200, maxPrice: 800, estimatedTime: '3-5 hours', defaultScope: 'Power washing including exterior walls, driveway, walkways, and patio areas.' },
      { name: 'Chimney Cleaning', description: 'Clean and inspect chimney', basePrice: 250, unitType: 'fixed', minPrice: 180, maxPrice: 500, estimatedTime: '2-3 hours', defaultScope: 'Chimney cleaning including soot removal, inspection, and safety check.' },
      { name: 'Seal Coating', description: 'Apply protective seal to surfaces', basePrice: 600, unitType: 'fixed', minPrice: 400, maxPrice: 1200, estimatedTime: '1 day', defaultScope: 'Seal coating including surface preparation and application of protective sealant.' },
      { name: 'Tree Trimming', description: 'Trim overgrown trees and bushes', basePrice: 450, unitType: 'fixed', minPrice: 300, maxPrice: 1500, estimatedTime: '1 day', defaultScope: 'Tree trimming including removal of dead branches, shaping, and cleanup.' },
      { name: 'Pest Control', description: 'Regular pest prevention treatment', basePrice: 120, unitType: 'fixed', minPrice: 80, maxPrice: 300, estimatedTime: '1-2 hours', defaultScope: 'Pest control including inspection, treatment application, and prevention measures.' },
      { name: 'Roof Inspection', description: 'Comprehensive roof assessment', basePrice: 150, unitType: 'fixed', minPrice: 100, maxPrice: 300, estimatedTime: '1-2 hours', defaultScope: 'Roof inspection including shingle condition assessment, leak detection, and repair recommendations.' },
      { name: 'Deck Maintenance', description: 'Cleaning and sealing of deck', basePrice: 500, unitType: 'fixed', minPrice: 300, maxPrice: 1000, estimatedTime: '1 day', defaultScope: 'Deck maintenance including cleaning, sanding, and application of sealant or stain.' },
      { name: 'Plumbing Inspection', description: 'Complete plumbing system check', basePrice: 180, unitType: 'fixed', minPrice: 120, maxPrice: 350, estimatedTime: '1-2 hours', defaultScope: 'Plumbing inspection including leak detection, pipe condition assessment, and water pressure testing.' },
    ]
  },
  {
    name: 'Installation',
    description: 'New fixture and appliance setup',
    icon: '📦',
    color: '#10B981', // Emerald
    services: [
      { name: 'Light Fixture Installation', description: 'Install new lighting fixtures', basePrice: 150, unitType: 'per_unit', minPrice: 100, maxPrice: 400, estimatedTime: '1-2 hours per fixture', defaultScope: 'Light fixture installation including electrical connection, mounting, and testing.' },
      { name: 'Ceiling Fan Installation', description: 'Install new ceiling fans', basePrice: 200, unitType: 'per_unit', minPrice: 150, maxPrice: 450, estimatedTime: '2-3 hours per fan', defaultScope: 'Ceiling fan installation including electrical connection, mounting, and balancing.' },
      { name: 'Smart Home Device Setup', description: 'Install and configure smart devices', basePrice: 175, unitType: 'hourly', minPrice: 100, maxPrice: 500, estimatedTime: '1-3 hours', defaultScope: 'Smart home device installation including setup, configuration, and testing.' },
      { name: 'Appliance Installation', description: 'Install new appliances', basePrice: 200, unitType: 'per_unit', minPrice: 150, maxPrice: 600, estimatedTime: '2-4 hours per appliance', defaultScope: 'Appliance installation including delivery, connection, and testing of operation.' },
      { name: 'Bathroom Fixture Installation', description: 'Install new sinks, toilets, showers', basePrice: 300, unitType: 'per_unit', minPrice: 200, maxPrice: 800, estimatedTime: '2-4 hours per fixture', defaultScope: 'Bathroom fixture installation including plumbing connection and sealing.' },
      { name: 'Kitchen Faucet Installation', description: 'Install new kitchen faucets', basePrice: 180, unitType: 'fixed', minPrice: 120, maxPrice: 350, estimatedTime: '1-2 hours', defaultScope: 'Kitchen faucet installation including removal of old faucet and installation of new one.' },
      { name: 'Garage Door Opener Installation', description: 'Install new garage door opener', basePrice: 350, unitType: 'fixed', minPrice: 250, maxPrice: 700, estimatedTime: '3-4 hours', defaultScope: 'Garage door opener installation including mounting, wiring, and programming.' },
      { name: 'Security System Installation', description: 'Install home security system', basePrice: 500, unitType: 'fixed', minPrice: 300, maxPrice: 1500, estimatedTime: '4-6 hours', defaultScope: 'Security system installation including camera mounting, wiring, and configuration.' },
      { name: 'Water Heater Installation', description: 'Install new water heater', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 2000, estimatedTime: '3-5 hours', defaultScope: 'Water heater installation including removal of old unit and installation of new water heater.' },
      { name: 'Window AC Installation', description: 'Install window air conditioner', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 400, estimatedTime: '1-2 hours', defaultScope: 'Window AC installation including mounting, sealing, and electrical connection.' },
    ]
  },
  {
    name: 'Cleaning',
    description: 'Deep cleaning and sanitization',
    icon: '✨',
    color: '#06B6D4', // Cyan
    services: [
      { name: 'Post-Construction Cleaning', description: 'Deep clean after renovation work', basePrice: 500, unitType: 'fixed', minPrice: 300, maxPrice: 1500, estimatedTime: '4-8 hours', defaultScope: 'Post-construction cleaning including dust removal, surface cleaning, and debris removal.' },
      { name: 'Carpet Deep Cleaning', description: 'Professional carpet cleaning', basePrice: 150, unitType: 'per_room', minPrice: 100, maxPrice: 400, estimatedTime: '1-2 hours per room', defaultScope: 'Carpet deep cleaning including stain treatment and sanitization.' },
      { name: 'Window Cleaning', description: 'Interior and exterior window cleaning', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 600, estimatedTime: '2-4 hours', defaultScope: 'Window cleaning including interior and exterior glass, frames, and sills.' },
      { name: 'Pressure Washing', description: 'Exterior surface cleaning', basePrice: 400, unitType: 'fixed', minPrice: 250, maxPrice: 1000, estimatedTime: '3-6 hours', defaultScope: 'Pressure washing including siding, driveway, walkways, and patio.' },
      { name: 'Gutter Cleaning', description: 'Remove debris from gutters', basePrice: 180, unitType: 'fixed', minPrice: 120, maxPrice: 350, estimatedTime: '2-3 hours', defaultScope: 'Gutter cleaning including removal of leaves and debris, and downspout flushing.' },
      { name: 'Chimney Sweeping', description: 'Clean fireplace and chimney', basePrice: 250, unitType: 'fixed', minPrice: 180, maxPrice: 500, estimatedTime: '2-3 hours', defaultScope: 'Chimney sweeping including soot removal and inspection.' },
      { name: 'Air Duct Cleaning', description: 'Clean HVAC air ducts', basePrice: 450, unitType: 'fixed', minPrice: 300, maxPrice: 1200, estimatedTime: '3-5 hours', defaultScope: 'Air duct cleaning including removal of dust and allergens from duct system.' },
      { name: 'Tile & Grout Cleaning', description: 'Deep clean tile surfaces', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 800, estimatedTime: '2-4 hours', defaultScope: 'Tile and grout cleaning including steam cleaning and sealing.' },
      { name: 'Upholstery Cleaning', description: 'Professional furniture cleaning', basePrice: 200, unitType: 'per_item', minPrice: 150, maxPrice: 500, estimatedTime: '1-2 hours per item', defaultScope: 'Upholstery cleaning including stain removal and fabric protection.' },
      { name: 'Move-In/Move-Out Cleaning', description: 'Complete home cleaning for moving', basePrice: 350, unitType: 'fixed', minPrice: 250, maxPrice: 800, estimatedTime: '4-6 hours', defaultScope: 'Complete home cleaning including all rooms, appliances, and fixtures.' },
    ]
  },
  {
    name: 'Inspection',
    description: 'Professional assessment and evaluation',
    icon: '🔍',
    color: '#6366F1', // Indigo
    services: [
      { name: 'Home Inspection', description: 'Complete home condition assessment', basePrice: 450, unitType: 'fixed', minPrice: 350, maxPrice: 800, estimatedTime: '3-4 hours', defaultScope: 'Complete home inspection including structural, electrical, plumbing, and roofing assessment.' },
      { name: 'Roof Inspection', description: 'Detailed roof condition check', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 400, estimatedTime: '1-2 hours', defaultScope: 'Roof inspection including shingle condition, flashing, and leak detection.' },
      { name: 'Termite Inspection', description: 'Check for termite damage', basePrice: 150, unitType: 'fixed', minPrice: 100, maxPrice: 300, estimatedTime: '1-2 hours', defaultScope: 'Termite inspection including visual assessment and moisture meter testing.' },
      { name: 'Mold Inspection', description: 'Check for mold and moisture issues', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 600, estimatedTime: '2-3 hours', defaultScope: 'Mold inspection including air quality testing and moisture detection.' },
      { name: 'Foundation Inspection', description: 'Check for structural issues', basePrice: 350, unitType: 'fixed', minPrice: 250, maxPrice: 700, estimatedTime: '2-3 hours', defaultScope: 'Foundation inspection including crack assessment and structural evaluation.' },
      { name: 'Electrical Inspection', description: 'Complete electrical system check', basePrice: 250, unitType: 'fixed', minPrice: 180, maxPrice: 500, estimatedTime: '2-3 hours', defaultScope: 'Electrical inspection including panel assessment, outlet testing, and safety check.' },
      { name: 'Plumbing Inspection', description: 'Complete plumbing system assessment', basePrice: 220, unitType: 'fixed', minPrice: 150, maxPrice: 450, estimatedTime: '2-3 hours', defaultScope: 'Plumbing inspection including pipe condition, leak detection, and water pressure testing.' },
      { name: 'HVAC Inspection', description: 'Heating and cooling system check', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 400, estimatedTime: '1-2 hours', defaultScope: 'HVAC inspection including system performance, efficiency, and safety check.' },
      { name: 'Pre-Purchase Inspection', description: 'Inspection before buying property', basePrice: 500, unitType: 'fixed', minPrice: 400, maxPrice: 900, estimatedTime: '3-4 hours', defaultScope: 'Pre-purchase inspection including all major systems and structural components.' },
      { name: 'Insurance Inspection', description: 'Inspection for insurance purposes', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 600, estimatedTime: '2-3 hours', defaultScope: 'Insurance inspection including documentation of property condition and safety features.' },
    ]
  },
  {
    name: 'Plumbing',
    description: 'Water and drainage systems',
    icon: '🚿',
    color: '#0EA5E9', // Sky Blue
    services: [
      { name: 'Water Heater Installation', description: 'Install new water heater', basePrice: 850, unitType: 'fixed', minPrice: 500, maxPrice: 2000, estimatedTime: '3-4 hours', defaultScope: 'Water heater installation including removal of old unit and installation of new one.' },
      { name: 'Faucet Replacement', description: 'Replace old or leaking faucets', basePrice: 175, unitType: 'per_unit', minPrice: 120, maxPrice: 350, estimatedTime: '1-2 hours per faucet', defaultScope: 'Faucet replacement including removal of old faucet and installation of new one.' },
      { name: 'Toilet Installation', description: 'Install new toilet', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 600, estimatedTime: '2-3 hours', defaultScope: 'Toilet installation including removal of old toilet and installation of new one.' },
      { name: 'Pipe Repair', description: 'Fix leaking or broken pipes', basePrice: 350, unitType: 'hourly', minPrice: 200, maxPrice: 1200, estimatedTime: '2-6 hours', defaultScope: 'Pipe repair including leak detection and pipe replacement.' },
      { name: 'Drain Cleaning', description: 'Clear clogged drains', basePrice: 150, unitType: 'fixed', minPrice: 100, maxPrice: 400, estimatedTime: '1-2 hours', defaultScope: 'Drain cleaning including snaking and hydro-jetting as needed.' },
      { name: 'Sump Pump Installation', description: 'Install basement sump pump', basePrice: 1200, unitType: 'fixed', minPrice: 800, maxPrice: 2500, estimatedTime: '4-6 hours', defaultScope: 'Sump pump installation including pit excavation and pump setup.' },
      { name: 'Water Line Repair', description: 'Fix main water line issues', basePrice: 1500, unitType: 'fixed', minPrice: 800, maxPrice: 5000, estimatedTime: '1-2 days', defaultScope: 'Water line repair including excavation and pipe replacement.' },
      { name: 'Septic System Repair', description: 'Fix septic tank issues', basePrice: 2000, unitType: 'fixed', minPrice: 1000, maxPrice: 8000, estimatedTime: '2-3 days', defaultScope: 'Septic system repair including tank inspection and component replacement.' },
      { name: 'Water Filtration Installation', description: 'Install whole-house water filter', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 2000, estimatedTime: '3-4 hours', defaultScope: 'Water filtration system installation including plumbing connections.' },
      { name: 'Garbage Disposal Installation', description: 'Install new garbage disposal', basePrice: 250, unitType: 'fixed', minPrice: 180, maxPrice: 500, estimatedTime: '1-2 hours', defaultScope: 'Garbage disposal installation including electrical and plumbing connections.' },
    ]
  },
  {
    name: 'Electrical',
    description: 'Wiring and power systems',
    icon: '🔌',
    color: '#F97316', // Orange
    services: [
      { name: 'Electrical Panel Upgrade', description: 'Upgrade electrical service panel', basePrice: 2000, unitType: 'fixed', minPrice: 1200, maxPrice: 5000, estimatedTime: '1-2 days', defaultScope: 'Electrical panel upgrade including new panel installation and circuit connections.' },
      { name: 'Outlet Installation', description: 'Install new electrical outlets', basePrice: 150, unitType: 'per_unit', minPrice: 100, maxPrice: 300, estimatedTime: '1-2 hours per outlet', defaultScope: 'Outlet installation including wiring and mounting.' },
      { name: 'Light Switch Replacement', description: 'Replace old or faulty switches', basePrice: 100, unitType: 'per_unit', minPrice: 75, maxPrice: 200, estimatedTime: '30-60 minutes per switch', defaultScope: 'Light switch replacement including wiring and installation.' },
      { name: 'Ceiling Fan Installation', description: 'Install new ceiling fan', basePrice: 220, unitType: 'per_unit', minPrice: 150, maxPrice: 450, estimatedTime: '2-3 hours per fan', defaultScope: 'Ceiling fan installation including electrical connection and mounting.' },
      { name: 'Light Fixture Installation', description: 'Install new light fixtures', basePrice: 175, unitType: 'per_unit', minPrice: 120, maxPrice: 400, estimatedTime: '1-2 hours per fixture', defaultScope: 'Light fixture installation including wiring and mounting.' },
      { name: 'EV Charger Installation', description: 'Install electric vehicle charger', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 2000, estimatedTime: '4-6 hours', defaultScope: 'EV charger installation including electrical circuit setup and mounting.' },
      { name: 'Generator Installation', description: 'Install backup generator', basePrice: 3000, unitType: 'fixed', minPrice: 2000, maxPrice: 8000, estimatedTime: '1-2 days', defaultScope: 'Generator installation including fuel line, electrical connection, and testing.' },
      { name: 'Surge Protector Installation', description: 'Install whole-house surge protection', basePrice: 400, unitType: 'fixed', minPrice: 250, maxPrice: 800, estimatedTime: '2-3 hours', defaultScope: 'Surge protector installation including panel connection.' },
      { name: 'GFCI Outlet Installation', description: 'Install ground fault outlets', basePrice: 180, unitType: 'per_unit', minPrice: 120, maxPrice: 350, estimatedTime: '1-2 hours per outlet', defaultScope: 'GFCI outlet installation in bathrooms, kitchens, and outdoor areas.' },
      { name: 'Home Theater Wiring', description: 'Install audio/video wiring', basePrice: 600, unitType: 'fixed', minPrice: 400, maxPrice: 1500, estimatedTime: '4-6 hours', defaultScope: 'Home theater wiring including speaker and video cable installation.' },
    ]
  },
  {
    name: 'Painting',
    description: 'Interior and exterior painting',
    icon: '🎨',
    color: '#EC4899', // Pink
    services: [
      { name: 'Interior Room Painting', description: 'Paint walls and ceilings', basePrice: 500, unitType: 'per_room', minPrice: 300, maxPrice: 1500, estimatedTime: '1-2 days per room', defaultScope: 'Interior painting including prep work, priming, and two coats of paint.' },
      { name: 'Exterior House Painting', description: 'Paint exterior of house', basePrice: 3000, unitType: 'fixed', minPrice: 1500, maxPrice: 8000, estimatedTime: '3-5 days', defaultScope: 'Exterior painting including pressure washing, prep work, and paint application.' },
      { name: 'Cabinet Painting', description: 'Paint kitchen or bathroom cabinets', basePrice: 1200, unitType: 'fixed', minPrice: 800, maxPrice: 3000, estimatedTime: '3-4 days', defaultScope: 'Cabinet painting including cleaning, sanding, priming, and painting.' },
      { name: 'Deck Staining', description: 'Stain and seal deck', basePrice: 600, unitType: 'fixed', minPrice: 400, maxPrice: 1500, estimatedTime: '1-2 days', defaultScope: 'Deck staining including cleaning, sanding, and application of stain/sealer.' },
      { name: 'Fence Painting', description: 'Paint or stain fence', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 2000, estimatedTime: '2-3 days', defaultScope: 'Fence painting including cleaning, prep work, and paint/stain application.' },
      { name: 'Trim Painting', description: 'Paint interior trim and molding', basePrice: 300, unitType: 'fixed', minPrice: 200, maxPrice: 800, estimatedTime: '1-2 days', defaultScope: 'Trim painting including taping, sanding, and painting of all trim work.' },
      { name: 'Ceiling Painting', description: 'Paint ceilings only', basePrice: 250, unitType: 'per_room', minPrice: 150, maxPrice: 600, estimatedTime: '1 day per room', defaultScope: 'Ceiling painting including prep work and paint application.' },
      { name: 'Accent Wall Painting', description: 'Create feature wall', basePrice: 200, unitType: 'fixed', minPrice: 150, maxPrice: 500, estimatedTime: '1 day', defaultScope: 'Accent wall painting including design consultation and execution.' },
      { name: 'Murals & Designs', description: 'Custom wall murals', basePrice: 1000, unitType: 'fixed', minPrice: 500, maxPrice: 5000, estimatedTime: '2-5 days', defaultScope: 'Custom mural painting including design and execution.' },
      { name: 'Commercial Painting', description: 'Paint commercial spaces', basePrice: 2000, unitType: 'fixed', minPrice: 1000, maxPrice: 10000, estimatedTime: 'Varies by size', defaultScope: 'Commercial painting including all prep work and paint application.' },
    ]
  },
  {
    name: 'Landscaping',
    description: 'Outdoor and garden work',
    icon: '🌿',
    color: '#22C55E', // Green
    services: [
      { name: 'Lawn Installation', description: 'Install new sod lawn', basePrice: 1500, unitType: 'fixed', minPrice: 800, maxPrice: 5000, estimatedTime: '2-3 days', defaultScope: 'Lawn installation including soil prep, grading, and sod installation.' },
      { name: 'Garden Installation', description: 'Create new garden beds', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 3000, estimatedTime: '1-2 days', defaultScope: 'Garden installation including bed creation, soil amendment, and planting.' },
      { name: 'Tree Planting', description: 'Plant new trees', basePrice: 200, unitType: 'per_unit', minPrice: 150, maxPrice: 500, estimatedTime: '1-2 hours per tree', defaultScope: 'Tree planting including hole digging, planting, and staking.' },
      { name: 'Irrigation System Installation', description: 'Install sprinkler system', basePrice: 2500, unitType: 'fixed', minPrice: 1500, maxPrice: 6000, estimatedTime: '3-4 days', defaultScope: 'Irrigation system installation including trenching, piping, and controller setup.' },
      { name: 'Patio Installation', description: 'Install stone or paver patio', basePrice: 3000, unitType: 'fixed', minPrice: 1500, maxPrice: 10000, estimatedTime: '3-5 days', defaultScope: 'Patio installation including base preparation and stone/paving.' },
      { name: 'Retaining Wall Construction', description: 'Build retaining wall', basePrice: 2000, unitType: 'fixed', minPrice: 1000, maxPrice: 8000, estimatedTime: '2-4 days', defaultScope: 'Retaining wall construction including excavation and wall building.' },
      { name: 'Landscape Lighting', description: 'Install outdoor lighting', basePrice: 1200, unitType: 'fixed', minPrice: 800, maxPrice: 4000, estimatedTime: '2-3 days', defaultScope: 'Landscape lighting installation including wiring and fixture placement.' },
      { name: 'Water Feature Installation', description: 'Install pond or fountain', basePrice: 2500, unitType: 'fixed', minPrice: 1500, maxPrice: 10000, estimatedTime: '3-5 days', defaultScope: 'Water feature installation including excavation, lining, and pump setup.' },
      { name: 'Garden Pathway Installation', description: 'Create stone pathways', basePrice: 800, unitType: 'fixed', minPrice: 500, maxPrice: 3000, estimatedTime: '1-2 days', defaultScope: 'Garden pathway installation including base prep and stone laying.' },
      { name: 'Seasonal Cleanup', description: 'Spring/fall yard cleanup', basePrice: 400, unitType: 'fixed', minPrice: 250, maxPrice: 1000, estimatedTime: '1 day', defaultScope: 'Seasonal cleanup including leaf removal, pruning, and debris hauling.' },
    ]
  }
];

async function seedDatabase() {
  console.log('🌱 Starting to seed database...');
  
  try {
    // Clear existing data
    await prisma.service.deleteMany({});
    await prisma.serviceCategory.deleteMany({});
    
    console.log('✅ Cleared existing data');
    
    // Create categories and services
    for (const categoryData of categories) {
      console.log(`📝 Creating category: ${categoryData.name}`);
      
      const category = await prisma.serviceCategory.create({
        data: {
          name: categoryData.name,
          description: categoryData.description,
          icon: categoryData.icon,
          color: categoryData.color,
          sortOrder: categories.indexOf(categoryData) + 1,
          isActive: true
        }
      });
      
      console.log(`   ✅ Created category: ${category.name}`);
      
      // Create services for this category
      for (const serviceData of categoryData.services) {
        await prisma.service.create({
          data: {
            name: serviceData.name,
            description: serviceData.description,
            basePrice: serviceData.basePrice,
            unitType: serviceData.unitType,
            minPrice: serviceData.minPrice,
            maxPrice: serviceData.maxPrice,
            estimatedTime: serviceData.estimatedTime,
            defaultScope: serviceData.defaultScope,
            categoryId: category.id,
            sortOrder: categoryData.services.indexOf(serviceData) + 1,
            isActive: true
          }
        });
      }
      
      console.log(`   ✅ Added ${categoryData.services.length} services to ${category.name}`);
    }
    
    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Created ${categories.length} categories`);
    console.log(`📊 Created ${categories.reduce((acc, cat) => acc + cat.services.length, 0)} services`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function
seedDatabase();