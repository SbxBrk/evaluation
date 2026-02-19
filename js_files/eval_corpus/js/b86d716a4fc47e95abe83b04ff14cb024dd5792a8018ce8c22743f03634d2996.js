
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,-65537,-714194679,-13789];
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    const v3 = Array(4096);
FuzzerInjectionPoint(4);
    v3[3351] = v0;
FuzzerInjectionPoint(5);
    v3.fill(v3);
FuzzerInjectionPoint(6);
    JSON.stringify({ b: v3 });
FuzzerInjectionPoint(7);
} catch(e8) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);