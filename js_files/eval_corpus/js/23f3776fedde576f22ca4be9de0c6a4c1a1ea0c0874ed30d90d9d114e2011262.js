
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = new Int16Array(2891);
FuzzerInjectionPoint(4);
for (const v5 in v4) {
FuzzerInjectionPoint(5);
    const v6 = ++v0;
FuzzerInjectionPoint(6);
    const v9 = ("63515").constructor.fromCodePoint(v6, v5, v6);
FuzzerInjectionPoint(7);
    v9.replaceAll(v9, v9);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);