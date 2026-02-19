
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v8 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(3);
    const v10 = new Float32Array(v8);
FuzzerInjectionPoint(4);
    v10.constructor = Float64Array;
FuzzerInjectionPoint(5);
    v10.slice();
FuzzerInjectionPoint(6);
    function f12(a13, a14) {
FuzzerInjectionPoint(7);
        a13.call(a13, a13);
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v17 = new Promise(f12);
FuzzerInjectionPoint(11);
    try { v17(); } catch (e) {}
FuzzerInjectionPoint(12);
    v17.then(a1);
FuzzerInjectionPoint(13);
    return Float64Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);