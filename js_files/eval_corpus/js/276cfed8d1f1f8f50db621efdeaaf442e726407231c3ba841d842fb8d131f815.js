
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 128;
FuzzerInjectionPoint(2);
const v4 = new Int16Array(2891);
FuzzerInjectionPoint(3);
for (const v5 in v4) {
FuzzerInjectionPoint(4);
    const v6 = ++v1;
FuzzerInjectionPoint(5);
    const v11 = [("63515").constructor.fromCodePoint(v6, v5)];
FuzzerInjectionPoint(6);
    Reflect.apply(Date.parse, "63515", v11);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);