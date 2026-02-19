
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 25; v0++) {
FuzzerInjectionPoint(2);
    let v2 = 5;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    const v6 = new SharedArrayBuffer(v0, { maxByteLength: 4096 });
FuzzerInjectionPoint(5);
    const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(6);
    v8.copyWithin(v2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);