import { Injectable } from '@nestjs/common';

@Injectable()
export class ApartmentUniquenessDetector {
  private readonly matchThreshold = 0.85;
  private readonly reviewThreshold = 0.70;
  private readonly weights = {
    complexName: 0.30,
    address: 0.25,
    specifications: 0.25,
    price: 0.15,
    developer: 0.05,
  };

  async findDuplicates(newApartment: any, existingApartments: any[]) {
    const candidates = [];

    for (const existing of existingApartments) {
      const score = await this.calculateMatchScore(newApartment, existing);
      
      if (score >= this.reviewThreshold) {
        candidates.push({
          apartment: existing,
          score: score,
          isMatch: score >= this.matchThreshold,
        });
      }
    }

    // Sort by score descending
    return candidates.sort((a, b) => b.score - a.score);
  }

  async calculateMatchScore(apt1: any, apt2: any) {
    const scores = {};
    
    // Calculate individual scores
    scores.complexName = this.calculateComplexNameScore(apt1.complexName, apt2.complexName);
    scores.specifications = this.calculateSpecsScore(apt1, apt2);
    scores.price = this.calculatePriceScore(apt1.price, apt2.price);
    scores.developer = this.calculateDeveloperScore(apt1.developerId, apt2.developerId);
    
    // Calculate weighted total
    let totalScore = 0;
    let totalWeight = 0;
    
    for (const [criterion, weight] of Object.entries(this.weights)) {
      if (scores[criterion] !== undefined) {
        totalScore += scores[criterion] * weight;
        totalWeight += weight;
      }
    }
    
    return totalWeight > 0 ? totalScore / totalWeight : 0;
  }

  private calculateComplexNameScore(name1: string, name2: string): number {
    const normalized1 = this.normalizeComplexName(name1);
    const normalized2 = this.normalizeComplexName(name2);
    
    if (normalized1 === normalized2) return 1.0;
    
    const similarity = this.levenshteinSimilarity(normalized1, normalized2);
    
    if (similarity > 0.9) return 0.95;
    if (similarity > 0.8) return 0.8;
    if (similarity > 0.7) return 0.6;
    
    return 0.0;
  }

  private calculateSpecsScore(apt1: any, apt2: any): number {
    let score = 0;
    let totalWeight = 0;
    
    // Rooms (exact match)
    if (apt1.rooms === apt2.rooms) {
      score += 0.4;
    }
    totalWeight += 0.4;
    
    // Area (with tolerance)
    const areaDiff = Math.abs(apt1.area - apt2.area);
    const areaTolerance = Math.max(apt1.area, apt2.area) * 0.05;
    
    if (areaDiff <= areaTolerance) {
      score += 0.3;
    } else if (areaDiff <= areaTolerance * 2) {
      score += 0.15;
    }
    totalWeight += 0.3;
    
    // Year (exact or within 1 year)
    if (apt1.completionYear === apt2.completionYear) {
      score += 0.3;
    } else if (Math.abs(apt1.completionYear - apt2.completionYear) <= 1) {
      score += 0.15;
    }
    totalWeight += 0.3;
    
    return totalWeight > 0 ? score / totalWeight : 0;
  }

  private calculatePriceScore(price1: number, price2: number): number {
    const priceDiff = Math.abs(price1 - price2);
    const avgPrice = (price1 + price2) / 2;
    const priceDiffPercent = priceDiff / avgPrice;
    
    if (priceDiffPercent <= 0.05) return 0.95;
    if (priceDiffPercent <= 0.10) return 0.8;
    if (priceDiffPercent <= 0.20) return 0.5;
    
    return 0.0;
  }

  private calculateDeveloperScore(dev1: string, dev2: string): number {
    if (!dev1 || !dev2) return 0.5;
    return dev1 === dev2 ? 1.0 : 0.0;
  }

  private normalizeComplexName(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private levenshteinSimilarity(str1: string, str2: string): number {
    const maxLength = Math.max(str1.length, str2.length);
    if (maxLength === 0) return 1.0;
    
    const distance = this.levenshteinDistance(str1, str2);
    return 1 - (distance / maxLength);
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }
}
