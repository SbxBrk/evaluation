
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
    const v8 = ("63515").constructor.fromCodePoint(v5, v4, v5);
FuzzerInjectionPoint(6);
    v8.toLocaleUpperCase().replaceAll(v8, v8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);