
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = new SharedArrayBuffer(v0);
FuzzerInjectionPoint(3);
    const v4 = new Int8Array(v2);
FuzzerInjectionPoint(4);
    v4.sort();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);