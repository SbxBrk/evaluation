
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /X/udg;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    return this.console.trace(a6);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3("symbol", v0, Uint16Array);
FuzzerInjectionPoint(6);