import { Bank } from '../../src/bank/bank'

describe('Bank', (): void => {
  let bank: Bank

  beforeEach((): void => {
    bank = new Bank()
  })

  describe('deposit', (): void => {
    test('increases balance by the specified amount', (): void => {
      bank.deposit(100)
      expect(bank.getBalance()).toBe(100)

      bank.deposit(50)
      expect(bank.getBalance()).toBe(150)
    })
  })

  describe('withdraw', (): void => {
    test('decreases balance by the specified amount and returns withdrawn amount', (): void => {
      bank.deposit(100)

      const withdrawnAmount = bank.withdraw(40)

      expect(withdrawnAmount).toBe(40)
      expect(bank.getBalance()).toBe(60)
    })
  })

  describe('hasEnoughBalance', (): void => {
    test('returns true when balance is 25 or more', (): void => {
      bank.deposit(25)

      expect(bank.hasEnoughBalance()).toBe(true)
    })

    test('returns false when balance is less than 25', (): void => {
      bank.deposit(24)

      expect(bank.hasEnoughBalance()).toBe(false)
    })
  })
})
