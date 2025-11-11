import { MathService } from "./math.service";


describe('MathService', () => {

    let mathService: MathService;

    beforeEach(() => {
        mathService = new MathService();
    });

    it('mathService should be created', () => {
        expect(mathService).toBeTruthy();
    });

    it('should add two numbers correctly', () => {
        expect(mathService.add(2, 3)).toBe(5);
    });

    it('should subtract two numbers correctly', () => {
        expect(mathService.subtract(5, 3)).toBe(2);
    }); 
    it('should multiply two numbers correctly', () => {
        expect(mathService.multiply(2, 3)).toBe(6);
    });

    it('should divide two numbers correctly', () => {
        expect(mathService.divide(6, 3)).toBe(2);
    });
    it('should throw error when dividing by zero', () => {
        expect(() => mathService.divide(6, 0)).toThrowError('Division by zero is not allowed.');
    });
});