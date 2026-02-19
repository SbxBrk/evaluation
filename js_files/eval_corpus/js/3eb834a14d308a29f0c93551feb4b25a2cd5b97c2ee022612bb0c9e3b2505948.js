
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2, { maxByteLength: 5 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
for (const v7 in v6) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (let i10 = 0, i11 = 10; i11; i11--) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);