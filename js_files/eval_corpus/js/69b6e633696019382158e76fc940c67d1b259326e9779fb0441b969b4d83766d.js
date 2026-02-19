
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1073741823);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    arguments[1816] = arguments;
FuzzerInjectionPoint(4);
    return arguments;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(1073741823, v2, f3);
FuzzerInjectionPoint(7);