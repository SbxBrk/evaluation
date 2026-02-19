
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new SharedArrayBuffer(6, { maxByteLength: 3420 });
FuzzerInjectionPoint(4);
    const v10 = new Uint32Array(v8);
FuzzerInjectionPoint(5);
    v10.reverse();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);