
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.setTimeout;
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new Proxy(v1, v2);
FuzzerInjectionPoint(7);
new v8(f4);
FuzzerInjectionPoint(8);