
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [11];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v10 = new SharedArrayBuffer(3);
FuzzerInjectionPoint(5);
    const v11 = new Int8Array(v10);
FuzzerInjectionPoint(6);
    v11.includes(a5);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(v1, 9);
FuzzerInjectionPoint(9);