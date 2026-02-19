
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(4);
    const v13 = new Float64Array(v11);
FuzzerInjectionPoint(5);
    function f14() {
FuzzerInjectionPoint(6);
        return -2147483649;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v13.valueOf = f14;
FuzzerInjectionPoint(9);
    v13[8] = v13;
FuzzerInjectionPoint(10);
    const v15 = new Uint32Array(v11);
FuzzerInjectionPoint(11);
    v15.set(v13);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F1(-2147483649, F1, F1);
FuzzerInjectionPoint(14);