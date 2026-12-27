
class SolutionBulbs {

    cost = 0;

    constructor(cost) {
        this.cost = cost;
    }

    bulbs(N) {
        let flips = 0;

        for(let b of N) {
            
            let current = flips % 2 === 0 ? b : 1 - b;

            if(current === 1) continue;
            else flips++;
        }

        return flips;
    }
}


const solutionBulbs = new SolutionBulbs(0);
console.log(solutionBulbs.bulbs([0, 0, 1, 0, 0]));