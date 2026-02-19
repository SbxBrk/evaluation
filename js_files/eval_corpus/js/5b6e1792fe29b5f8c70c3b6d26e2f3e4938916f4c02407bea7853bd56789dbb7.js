
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1125);
FuzzerInjectionPoint(2);
let v4 = 2891;
FuzzerInjectionPoint(3);
for (const v5 in v2) {
FuzzerInjectionPoint(4);
    const v6 = ++v4;
FuzzerInjectionPoint(5);
    ("65536").constructor.fromCodePoint(v6, "65536").localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);