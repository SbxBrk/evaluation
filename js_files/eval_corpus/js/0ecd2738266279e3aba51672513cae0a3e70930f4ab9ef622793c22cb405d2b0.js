
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(3032);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (const v4 of v2) {
FuzzerInjectionPoint(6);
    v2[v4] = f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);