
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(1024);
FuzzerInjectionPoint(4);
    const v9 = new Uint32Array(v7);
FuzzerInjectionPoint(5);
    v9.reverse();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0, F0, F0);
FuzzerInjectionPoint(8);