
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Number.toString = f4;
FuzzerInjectionPoint(6);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(7);