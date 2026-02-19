
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v4 = new SharedArrayBuffer(v0, { maxByteLength: 2018 });
FuzzerInjectionPoint(3);
    const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(4);
    const t3 = v6.constructor;
FuzzerInjectionPoint(5);
    new t3(v6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);