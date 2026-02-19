
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    try { a2.constructor(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(4);
    const v9 = new Float64Array(6);
FuzzerInjectionPoint(5);
    const v11 = new SharedArrayBuffer(491, v6);
FuzzerInjectionPoint(6);
    const v13 = new Uint8ClampedArray(v11);
FuzzerInjectionPoint(7);
    v13.set(v9);
FuzzerInjectionPoint(8);
    return Uint8ClampedArray;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v15 = f1.prototype;
FuzzerInjectionPoint(11);
v15.constructor(v15);
FuzzerInjectionPoint(12);
for (let i19 = 0, i20 = 10; i20; i20--) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);