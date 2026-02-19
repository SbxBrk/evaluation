
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return arguments;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0(f0, f0, f0);
FuzzerInjectionPoint(5);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
    v5[2484935978] <<= 9007199254740990;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);