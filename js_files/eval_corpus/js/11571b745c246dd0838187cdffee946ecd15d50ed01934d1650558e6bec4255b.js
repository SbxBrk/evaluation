
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 30447n * 1174002447n;
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Number.toString = f5;
FuzzerInjectionPoint(6);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(7);