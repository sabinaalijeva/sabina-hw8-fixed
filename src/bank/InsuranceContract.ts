import { BaseContract } from './BaseContract'

export class InsuranceContract extends BaseContract {
  insuranceType: string
  premium: number
  termYears: number

  constructor(
    contractId: string,
    clientName: string,
    insuranceType: string,
    premium: number,
    termYears: number,
    isActive: boolean = false,
  ) {
    super(contractId, clientName, isActive)
    this.insuranceType = insuranceType
    this.premium = premium
    this.termYears = termYears
  }
  calculateTotalPremium() {
    return this.premium * this.termYears
  }
}
