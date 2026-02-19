
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    "function" >>> (F4 * 9);
FuzzerInjectionPoint(6);
    [f2,f2,f2];
FuzzerInjectionPoint(7);
    const v16 = { maxByteLength: 153 };
FuzzerInjectionPoint(8);
    const v18 = new SharedArrayBuffer(153, v16);
FuzzerInjectionPoint(9);
    const v19 = new Float32Array(v18);
FuzzerInjectionPoint(10);
    const v21 = new Float64Array(SharedArrayBuffer);
FuzzerInjectionPoint(11);
    v19.set(v21);
FuzzerInjectionPoint(12);
    return v16;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);