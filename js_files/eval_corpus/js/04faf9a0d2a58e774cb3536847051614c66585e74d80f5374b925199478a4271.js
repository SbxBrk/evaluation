
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f1[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(4);
Uint16Array.name.localeCompare(f1, "hlErk");
FuzzerInjectionPoint(5);