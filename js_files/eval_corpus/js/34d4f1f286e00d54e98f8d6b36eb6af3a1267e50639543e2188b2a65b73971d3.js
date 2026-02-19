
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(13);
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
    v2.includes(v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);