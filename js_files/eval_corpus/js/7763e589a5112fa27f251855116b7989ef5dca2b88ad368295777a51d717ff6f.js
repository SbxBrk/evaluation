
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-579328.7020899431,-3.0];
FuzzerInjectionPoint(2);
v1.push(383);
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return Uint32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v1, 136, { configurable: true, enumerable: true, get: f4, set: f4 });
FuzzerInjectionPoint(7);
const v6 = new Uint32Array(v1);
FuzzerInjectionPoint(8);
v6.toSorted();
FuzzerInjectionPoint(9);