
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(3);
    const v8 = new Float64Array(6);
FuzzerInjectionPoint(4);
    const v10 = new SharedArrayBuffer(491, v5);
FuzzerInjectionPoint(5);
    const v12 = new Uint8ClampedArray(v10);
FuzzerInjectionPoint(6);
    return v12.set(v8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0);
FuzzerInjectionPoint(9);