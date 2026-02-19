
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
    ("65536").constructor.fromCodePoint(v6, "65536", v6).normalize();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);