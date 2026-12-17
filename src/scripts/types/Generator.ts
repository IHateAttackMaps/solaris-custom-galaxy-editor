import type { Location } from "./Location";

export interface GeneratorOutput extends Location {
    linked?: boolean;
    linkedLocations?: GeneratorOutput[];
    homeStar?: boolean;
}

export interface MapGenerator {
    // playerCount: number, starsPerPlayer: number, seed?: string | null, startingStars?: number, initialHyperspaceRange?: number
    generateLocations: (playerCount: number, starsPerPlayer: number, ...params: any[]) => GeneratorOutput[];
}

export const GeneratorTypes = [
    { id: 'circular', name: 'Circular', requiresSeed: false, requiresStartingStars: false, requiresHyperspaceRange: false, usesLinkedLocations: false },
    { id: 'circularBalanced', name: 'Circular Balanced', requiresSeed: true, requiresStartingStars: true, requiresHyperspaceRange: true, usesLinkedLocations: true },
    { id: 'doughnut', name: 'Doughnut', requiresSeed: false, requiresStartingStars: false, requiresHyperspaceRange: false, usesLinkedLocations: false },
    { id: 'irregular', name: 'Irregular', requiresSeed: true, requiresStartingStars: true, requiresHyperspaceRange: true, usesLinkedLocations: true },
    { id: 'spiral', name: 'Spiral', requiresSeed: true, requiresStartingStars: false, requiresHyperspaceRange: false, usesLinkedLocations: false },
    { id: 'irregularNLimit', name: 'Irregular Neighbour Limited', requiresSeed: true, requiresStartingStars: true, requiresHyperspaceRange: true, usesLinkedLocations: true },
] as const;

export type GeneratorType = typeof GeneratorTypes[number];

export type PlayerDistribution = 'circular' | 'circularSequential' | 'random';

export interface AdvancedGeneratorParameter {
    readonly id: string;
    readonly name: string;
    value: number | string | boolean;
    type: 'number' | 'string' | 'boolean';
    readonly step?: number;
    readonly min?: number;
    readonly max?: number;
}

const CircularMapGeneratorAdvParams = [
    { id: 'starDensity', name: 'Star Density', value: 1.3 * 10 ** -4, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'offset', name: 'Offset', value: 0.5, type: 'number', min: 0 } as AdvancedGeneratorParameter
];

const DoughnutMapGeneratorAdvParams = [
    { id: 'starDensity', name: 'Star Density', value: 1.3 * 10 ** -4, type: 'number', min: 0 } as AdvancedGeneratorParameter
];

const IrregularMapGeneratorAdvParams = [
    { id: 'spread', name: 'Spread', value: 2.5, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'noiseBaseSpread', name: 'Noise Base Spread', value: 32.0, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'metaballFalloff', name: 'Metaball Falloff', value: 8.0, type: 'number' } as AdvancedGeneratorParameter
];

const SpiralMapGeneratorAdvParams = [
    { id: 'branchCount', name: 'Branch Count', value: 4, type: 'number', min: 1, step: 1 } as AdvancedGeneratorParameter,
    { id: 'copies', name: 'Branch Thickness', value: 2, type: 'number', min: 1, step: 1 } as AdvancedGeneratorParameter,
    { id: 'distanceFactor', name: 'Distance Factor', value: 0.15, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'angleDelta', name: 'Angle Delta', value: 1, type: 'number'} as AdvancedGeneratorParameter,
    { id: 'perlinScale', name: 'Perlin Scale', value: 1, type: 'number'} as AdvancedGeneratorParameter,
    { id: 'perlinGravity', name: 'Perlin Gravity', value: 0.01, type: 'number'} as AdvancedGeneratorParameter,
    { id: 'perlinBrownianMotion', name: 'Perlin Brownian Motion', value: 0.05, type: 'number'} as AdvancedGeneratorParameter,
    { id: 'minD', name: 'Padding Distance', value: 0.2, type: 'number', min: 0} as AdvancedGeneratorParameter
];

const IrregularNLimitMapGeneratorAdvParams = [
    { id: 'spread', name: 'Spread', value: 2.5, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'noiseBaseSpread', name: 'Noise Base Spread', value: 32.0, type: 'number', min: 0 } as AdvancedGeneratorParameter,
    { id: 'metaballFalloff', name: 'Metaball Falloff', value: 8.0, type: 'number' } as AdvancedGeneratorParameter,
    { id: 'minNeighbours', name: 'Minimum Neighbour Count', value: 3, type: 'number', min: 0, max: 6, step: 1 } as AdvancedGeneratorParameter,
    { id: 'maxNeighbours', name: 'Maximum Neighbour Count', value: 5, type: 'number', min: 1, max: 6, step: 1 } as AdvancedGeneratorParameter,
    { id: 'fixRounds', name: 'Iterations', value: 2, type: 'number', min: 0, step: 1 } as AdvancedGeneratorParameter
];

export const AdvancedGeneratorParameterMap = new Map<string, AdvancedGeneratorParameter[]>([
    ['circular', CircularMapGeneratorAdvParams],
    ['doughnut', DoughnutMapGeneratorAdvParams],
    ['irregular', IrregularMapGeneratorAdvParams],
    ['spiral', SpiralMapGeneratorAdvParams],
    ['irregularNLimit', IrregularNLimitMapGeneratorAdvParams]
]);