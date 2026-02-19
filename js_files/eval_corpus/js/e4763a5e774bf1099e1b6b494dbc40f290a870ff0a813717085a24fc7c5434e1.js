
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 16;
FuzzerInjectionPoint(2);
const v3 = new Int16Array(2891);
FuzzerInjectionPoint(3);
for (const v4 in v3) {
FuzzerInjectionPoint(4);
    const v5 = ++v0;
FuzzerInjectionPoint(5);
    const v7 = ("63515").constructor;
FuzzerInjectionPoint(6);
    v7.fromCodePoint(v5, v4, v5, "63515", v5).toLowerCase(v7, 2891, Int16Array);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);