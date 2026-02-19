
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = new Int16Array(2891);
FuzzerInjectionPoint(2);
const v11 = new Uint32Array(2891, -268435456, -268435456);
FuzzerInjectionPoint(3);
for (const v13 of v11) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (const v14 in v9) {
FuzzerInjectionPoint(6);
    const v15 = -v14;
FuzzerInjectionPoint(7);
    function f16(a17) {
FuzzerInjectionPoint(8);
        return v15;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);