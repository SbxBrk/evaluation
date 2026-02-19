
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(4);
    const v11 = new Float32Array(v9);
FuzzerInjectionPoint(5);
    v11[2] = v11;
FuzzerInjectionPoint(6);
    v11.constructor = Uint8Array;
FuzzerInjectionPoint(7);
    v11.slice();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);