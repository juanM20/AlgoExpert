class SolutionBulbs:

    def __init__(self, cost):
        self.cost = cost

    def bulbs(self, N):
        cost = 0

        for b in N:
            
            if cost % 2 == 0:
                b = b
            else:
                b = not b

            if b % 2 == 1:
                continue
            else:
                cost += 1

        return cost


solution_bulbs = SolutionBulbs(0)
print(solution_bulbs.bulbs([0, 0, 1, 0, 0]))
