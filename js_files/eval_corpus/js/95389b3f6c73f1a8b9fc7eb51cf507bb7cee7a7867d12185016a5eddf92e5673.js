
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 607;
FuzzerInjectionPoint(2);
const v4 = new Int16Array(2891);
FuzzerInjectionPoint(3);
for (const v5 in v4) {
FuzzerInjectionPoint(4);
    const v6 = ++v1;
FuzzerInjectionPoint(5);
    const v7 = ("65536").constructor;
FuzzerInjectionPoint(6);
    v7.fromCodePoint(v6, "65536", v6).toLowerCase("65536", "65536", v1, v4, v7);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);