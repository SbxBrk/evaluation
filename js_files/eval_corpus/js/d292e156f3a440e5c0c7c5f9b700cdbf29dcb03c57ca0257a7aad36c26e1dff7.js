
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return "8eu";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array.toString = f1;
FuzzerInjectionPoint(5);
const v5 = new Uint8Array();
FuzzerInjectionPoint(6);
v5[Uint8Array] = 255;
FuzzerInjectionPoint(7);