
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(2164);
FuzzerInjectionPoint(4);
    const v11 = new Uint8ClampedArray(v10);
FuzzerInjectionPoint(5);
    new Float32Array(v11);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1(Float32Array, Float32Array, Float32Array, F1);
FuzzerInjectionPoint(8);