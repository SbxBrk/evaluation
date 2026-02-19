
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(3);
    const v8 = new Uint32Array(v7);
FuzzerInjectionPoint(4);
    v8.constructor = Float64Array;
FuzzerInjectionPoint(5);
    v8.slice();
FuzzerInjectionPoint(6);
    return Float64Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);