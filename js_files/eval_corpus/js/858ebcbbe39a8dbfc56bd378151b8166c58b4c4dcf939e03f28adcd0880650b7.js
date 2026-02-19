
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(8, { maxByteLength: 9 });
FuzzerInjectionPoint(4);
    const v11 = new Uint32Array(v9);
FuzzerInjectionPoint(5);
    const v13 = new Int16Array();
FuzzerInjectionPoint(6);
    const t5 = v13.constructor;
FuzzerInjectionPoint(7);
    new t5(v11);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0(F0, F0, F0);
FuzzerInjectionPoint(10);