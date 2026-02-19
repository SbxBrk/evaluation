
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v4 in v3) {
FuzzerInjectionPoint(3);
    const v5 = -Float64Array;
FuzzerInjectionPoint(4);
    v5 >> v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
const t0 = "shift";
FuzzerInjectionPoint(8);
t0(2891, "shift", Int16Array, Int16Array);
FuzzerInjectionPoint(9);
} catch (e) {}
FuzzerInjectionPoint(10);