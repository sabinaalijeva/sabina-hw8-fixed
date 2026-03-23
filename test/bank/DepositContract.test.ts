import { DepositContract } from '../../src/bank/DepositContract'

describe('DepositContract fields', () => {
  test('DepositContract fields should be defined', () => {
    const depositContract = new DepositContract('1A', 'Mary', 1000, 3)
    expect(depositContract.contractId).toBe('1A')
    expect(depositContract.clientName).toBe('Mary')
    expect(depositContract.amount).toBe(1000)
    expect(depositContract.interestRate).toBe(3)
    expect(depositContract.isActive).toBe(false)
  })
})

describe('Check activate/deactivate', () => {
  let depositContract: DepositContract
  beforeEach(() => {
    depositContract = new DepositContract('1A', 'Mary', 1000, 3)
  })
  test('activate', () => {
    depositContract.activate()
  })
  test('deactivate', () => {
    depositContract.activate()
    depositContract.deactivate()
  })
})

describe('DepositContract calculation logic', () => {
  let depositContract: DepositContract
  let depositContract2: DepositContract
  let depositContract3: DepositContract

  beforeEach(async () => {
    depositContract = new DepositContract('1A', 'Mary', 1000, 3)
    depositContract2 = new DepositContract('2A', 'John', 0, 0)
    depositContract3 = new DepositContract('3A', 'Jane', -1000, 3)
  })

  test('interest calculated, positive', () => {
    expect(depositContract.calculateInterest()).toBe(30)
  })

  test('interest calculated, amount and interest 0', () => {
    expect(depositContract2.calculateInterest()).toBe(0)
  })

  test('interest calculated, negative amount', () => {
    expect(depositContract3.calculateInterest()).toBe(-30)
  })
})
