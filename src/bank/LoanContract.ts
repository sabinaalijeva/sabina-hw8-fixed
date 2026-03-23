import { BaseContract } from './BaseContract'

export class LoanContract extends BaseContract {
  loanAmount: number
  monthlyPayment: number
  loanTermMonths: number

  constructor(
    contractId: string,
    clientName: string,
    loanAmount: number,
    monthlyPayment: number,
    loanTermMonths: number,
    isActive: boolean = false,
  ) {
    super(contractId, clientName, isActive)
    this.loanAmount = loanAmount
    this.monthlyPayment = monthlyPayment
    this.loanTermMonths = loanTermMonths
  }

  calculateTotalPayment() {
    return this.monthlyPayment * this.loanTermMonths
  }
}