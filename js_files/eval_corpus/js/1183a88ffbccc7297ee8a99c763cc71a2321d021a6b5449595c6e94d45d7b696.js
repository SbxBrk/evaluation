
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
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
Object.defineProperty(v0, 3912271390, { configurable: true, enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
for (const v4 in v0) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);