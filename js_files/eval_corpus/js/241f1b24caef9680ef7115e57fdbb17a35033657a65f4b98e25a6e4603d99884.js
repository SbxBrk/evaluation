
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int8Array(1293);
FuzzerInjectionPoint(2);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(3);
    v4.join("undefined");
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new Uint8ClampedArray(536870889);
FuzzerInjectionPoint(6);