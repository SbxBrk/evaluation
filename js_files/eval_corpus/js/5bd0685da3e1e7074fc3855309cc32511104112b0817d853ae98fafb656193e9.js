
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
    let v4;
FuzzerInjectionPoint(4);
    try { v4 = v3.codePointAt(); } catch (e) {}
FuzzerInjectionPoint(5);
    -v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);