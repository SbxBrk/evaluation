
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v6 = 21;
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    const v8 = new SharedArrayBuffer(v6);
FuzzerInjectionPoint(5);
    const v10 = new Float32Array(v8);
FuzzerInjectionPoint(6);
    v10.constructor = Float64Array;
FuzzerInjectionPoint(7);
    v10.slice();
FuzzerInjectionPoint(8);
    return SharedArrayBuffer;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1, SharedArrayBuffer, f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);