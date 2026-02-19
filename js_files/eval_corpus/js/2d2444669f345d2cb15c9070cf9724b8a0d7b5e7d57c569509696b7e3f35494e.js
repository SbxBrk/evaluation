
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new constructor(constructor);
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    this.console.trace(v1, a3, f2);
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(v1);
FuzzerInjectionPoint(7);