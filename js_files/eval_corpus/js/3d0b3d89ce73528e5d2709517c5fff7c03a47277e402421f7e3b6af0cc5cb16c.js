
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = this.console;
FuzzerInjectionPoint(5);
v4.error(v4, v4, v4, f0);
FuzzerInjectionPoint(6);
v4.context().timeEnd(f0);
FuzzerInjectionPoint(7);