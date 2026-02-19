
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-51208,10];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(662);
FuzzerInjectionPoint(3);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
    const v6 = [v4];
FuzzerInjectionPoint(5);
    Reflect.apply(v0.indexOf, v3, v6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);