
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-16,10000,-9007199254740992,-3,2091297784,2,66370883,-15608];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v0, Symbol.toPrimitive, { configurable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
Object.defineProperty(v0, Symbol.toPrimitive, { writable: true, configurable: true, value: Symbol });
FuzzerInjectionPoint(10);