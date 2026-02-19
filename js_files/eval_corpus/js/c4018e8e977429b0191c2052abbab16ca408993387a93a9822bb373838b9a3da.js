
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
const v1 = --v0;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    this.console.trace(v1);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v0);
FuzzerInjectionPoint(8);