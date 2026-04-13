import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export type DensityBand = 'low' | 'moderate' | 'high' | 'critical';

export interface DensityCalculation {
  densityScore: number;
  densityBand: DensityBand;
}

/**
 * Oasis Intelligence: Density Calculator
 * 
 * Logic from PRD:
 * 1. Normalize peopleCount by zone area (SqM).
 * 2. Assign thresholds for operation bands.
 * 3. Escalation: Red (Critical) if > 4 persons per SqM (Safety threshold).
 */
export async function calculateZoneDensity(zoneId: string, peopleCount: number): Promise<DensityCalculation> {
  const zone = await prisma.zone.findUnique({
    where: { id: zoneId },
    select: { areaSqM: true }
  });

  if (!zone) throw new Error(`Zone ${zoneId} not found.`);

  const densityScore = peopleCount / zone.areaSqM;
  let densityBand: DensityBand = 'low';

  if (densityScore > 4.0) {
    densityBand = 'critical'; // Crowd-crush risk threshold
  } else if (densityScore > 2.5) {
    densityBand = 'high';
  } else if (densityScore > 1.0) {
    densityBand = 'moderate';
  }

  // Update the database with the new intelligence
  await prisma.zone.update({
    where: { id: zoneId },
    data: {
      peopleCount,
      densityScore,
      densityBand,
      updatedAt: new Date()
    }
  });

  return { densityScore, densityBand };
}
