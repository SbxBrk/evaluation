
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [128];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v0, ..."-1073741824" };
FuzzerInjectionPoint(3);
const v4 = new Uint8Array(v2, v2, v2);
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
    v4[v2] = v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);