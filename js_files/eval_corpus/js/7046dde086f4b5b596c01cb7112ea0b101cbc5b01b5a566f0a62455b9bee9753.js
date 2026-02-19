
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(174, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
    const v7 = new Int16Array(v6);
FuzzerInjectionPoint(4);
    v7.includes(v1);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);