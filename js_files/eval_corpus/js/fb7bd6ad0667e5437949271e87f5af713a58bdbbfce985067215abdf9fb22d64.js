
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(3);
    const v5 = new SharedArrayBuffer(v0, { maxByteLength: 257 });
FuzzerInjectionPoint(4);
    const v6 = new Int32Array(v5);
FuzzerInjectionPoint(5);
    const t4 = v6.constructor;
FuzzerInjectionPoint(6);
    new t4(v6);
FuzzerInjectionPoint(7);
    v0++;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);