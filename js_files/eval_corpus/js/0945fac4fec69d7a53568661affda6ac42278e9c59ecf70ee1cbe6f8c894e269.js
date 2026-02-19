
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 153 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(153, v2);
FuzzerInjectionPoint(3);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v13 = new Int16Array(v4);
FuzzerInjectionPoint(6);
    v13.constructor = Float64Array;
FuzzerInjectionPoint(7);
    v13.slice();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F5(v4, SharedArrayBuffer, v2, v4);
FuzzerInjectionPoint(10);