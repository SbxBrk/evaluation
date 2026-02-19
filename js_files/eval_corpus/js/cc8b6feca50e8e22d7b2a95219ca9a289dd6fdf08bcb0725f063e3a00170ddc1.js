
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v1, 10000, { configurable: true, enumerable: true, get: f2, set: f3 });
FuzzerInjectionPoint(9);
Object.defineProperty(v1, 10000, { enumerable: true, value: Int8Array });
FuzzerInjectionPoint(10);