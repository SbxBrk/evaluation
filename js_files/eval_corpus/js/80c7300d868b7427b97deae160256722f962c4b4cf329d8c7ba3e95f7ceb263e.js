
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ({}).constructor.entries(a4);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v14 = new SharedArrayBuffer(255, { maxByteLength: 255 });
FuzzerInjectionPoint(6);
const v16 = new Int8Array(v14);
FuzzerInjectionPoint(7);
const v17 = new F1(F1, F1);
FuzzerInjectionPoint(8);
const t7 = v17.constructor;
FuzzerInjectionPoint(9);
new t7("getFloat64", v16);
FuzzerInjectionPoint(10);