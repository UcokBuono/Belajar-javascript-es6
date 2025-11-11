export class Validator{
    constructor (minScore = 60, maxScore=100){
        this.minScore = minScore;
        this.maxScore = maxScore;
    }

    isValidScore = (score) => {
        return score >= this.minScore && score <= this.maxScore
    }

    getValidationDetail = (score) => {
        return {
            score,
            isValidScore : this.isValidScore(score),
            minScore : this.minScore,
            maxScore : this.maxScore,
            massage : this.isValidScore(score) ? `anda lulus` : `Score anda Kurang dari ${this.minScore}`
        }
    }
}