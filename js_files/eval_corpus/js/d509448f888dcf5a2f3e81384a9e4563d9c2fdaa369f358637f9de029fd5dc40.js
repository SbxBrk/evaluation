
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,-1901335008,63885];
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(v0, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(4);
for (const v7 in v6) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);