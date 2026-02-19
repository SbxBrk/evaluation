
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(4);
    const v12 = new Float64Array(v10);
FuzzerInjectionPoint(5);
    v12[8] = v12;
FuzzerInjectionPoint(6);
    const v13 = new Uint32Array(v10);
FuzzerInjectionPoint(7);
    v13.set(v12);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);