
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(4);
    new Uint8ClampedArray();
FuzzerInjectionPoint(5);
    const v10 = new Float64Array(v7);
FuzzerInjectionPoint(6);
    v10.sort();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
new Set();
FuzzerInjectionPoint(10);