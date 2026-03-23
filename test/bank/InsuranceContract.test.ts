import { InsuranceContract } from '../../src/bank/InsuranceContract'

describe('InsuranceContract fields', () => {
  test('Check saved fields, default', () => {
    const contract = new InsuranceContract('aaa', 'Broker', 'VIP', 999, 2)
    expect(contract.contractId).toBe('aaa')
    expect(contract.clientName).toBe('Broker')
    expect(contract.insuranceType).toBe('VIP')
    expect(contract.premium).toBe(999)
    expect(contract.termYears).toBe(2)
    expect(contract.isActive).toBe(false)
  })
})

describe('Check activate/deactivate', () => {
  let contract: InsuranceContract
  beforeEach(() => {
    contract = new InsuranceContract('aaa', 'Broker', 'VIP', 999, 2)
  })
  test('activate', () => {
    contract.activate()
  })
  test('deactivate', () => {
    contract.activate()
    contract.deactivate()
  })
})

describe('Check calculation logic', () => {
  test('calculate interest, positive', () => {
    const insuranceContract = new InsuranceContract(
      'bbb',
      'Test',
      'Health',
      500,
      20,
    )
    const result = insuranceContract.calculateTotalPremium()
    expect(result).toBe(10000)
  })

  test('calculate interest, negative', () => {
    const insuranceContract = new InsuranceContract(
      'ccc',
      'Test2',
      'Health',
      -1100,
      5.5,
    )
    const result = insuranceContract.calculateTotalPremium()
    expect(result).toBe(-6050)
  })

  test('calculate interest, float', () => {
    const insuranceContract = new InsuranceContract(
      'ccc',
      'Test3',
      'Health',
      24.26544,
      2,
    )
    const result = insuranceContract.calculateTotalPremium()
    expect(result).toBeCloseTo(48.53)
  })

  test('calculate interest, zero', () => {
    const insuranceContract = new InsuranceContract(
      'ccc',
      'Test3',
      'Health',
      24.26544,
      0,
    )
    const result = insuranceContract.calculateTotalPremium()
    expect(result).toBeCloseTo(0)
  })
})