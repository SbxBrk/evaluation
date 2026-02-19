
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(2164);
FuzzerInjectionPoint(4);
    const v10 = new Uint8ClampedArray(v9);
FuzzerInjectionPoint(5);
    new Int8Array(v10);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);