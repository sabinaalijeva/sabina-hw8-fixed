import { BaseContract } from './BaseContract'

export class DepositContract extends BaseContract {
  amount: number
  interestRate: number

  constructor(
    contractId: string,
    clientName: string,
    amount: number,
    interestRate: number,
    isActive: boolean = false,
  ) {
    super(contractId, clientName, isActive)
    this.amount = amount
    this.interestRate = interestRate
  }

  calculateInterest() {
    return this.amount * (this.interestRate / 100)
  }
}
