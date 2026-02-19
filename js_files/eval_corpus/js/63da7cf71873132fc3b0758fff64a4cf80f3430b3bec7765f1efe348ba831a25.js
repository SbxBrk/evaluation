
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824];
FuzzerInjectionPoint(2);
let v2 = 6;
FuzzerInjectionPoint(3);
v2++;
FuzzerInjectionPoint(4);
with (11) {
FuzzerInjectionPoint(5);
    v2 -= v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);