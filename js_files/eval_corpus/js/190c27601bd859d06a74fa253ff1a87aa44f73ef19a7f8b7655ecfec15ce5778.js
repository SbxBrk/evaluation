
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(4);
    const v13 = new Float64Array(v11);
FuzzerInjectionPoint(5);
    function f14() {
FuzzerInjectionPoint(6);
        return -1000000000000.0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v13, "toString", { writable: true, configurable: true, enumerable: true, value: f14 });
FuzzerInjectionPoint(9);
    v13[8] = v13;
FuzzerInjectionPoint(10);
    const v15 = new Int32Array(v11);
FuzzerInjectionPoint(11);
    v15.set(v13);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F2(Int32Array, F2, Int32Array);
FuzzerInjectionPoint(14);