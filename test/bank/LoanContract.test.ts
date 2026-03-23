import { LoanContract } from '../../src/bank/LoanContract'

describe('LoanContract fields', () => {
  test('Check saved fields, default', () => {
    const loanContract = new LoanContract('aaa', 'Name', 999, 24, 36)
    expect(loanContract.contractId).toBe('aaa')
    expect(loanContract.clientName).toBe('Name')
    expect(loanContract.loanAmount).toBe(999)
    expect(loanContract.monthlyPayment).toBe(24)
    expect(loanContract.loanTermMonths).toBe(36)
    expect(loanContract.isActive).toBe(false)
  })
})

describe('Check activate/deactivate', () => {
  let loanContract: LoanContract
  beforeEach(() => {
    loanContract = new LoanContract('aaa', 'Name', 999, 24, 36)
  })
  test('activate', () => {
    loanContract.activate()
  })
  test('deactivate', () => {
    loanContract.activate()
    loanContract.deactivate()
  })
})

describe('Total payment calculation logic', () => {
  test('calculate total, positive', () => {
    const loanContract = new LoanContract('aaa', 'Name', 999, 24, 36)
    expect(loanContract.calculateTotalPayment()).toBe(864)
  })
  test('calculate total, negative', () => {
    const loanContract = new LoanContract('aaa', 'Name', 999, -24, 36)
    expect(loanContract.calculateTotalPayment()).toBe(-864)
  })
  test('calculate total, zeros', () => {
    const loanContract = new LoanContract('aaa', 'Name', 999, 0, 0)
    expect(loanContract.calculateTotalPayment()).toBe(0)
  })
})
