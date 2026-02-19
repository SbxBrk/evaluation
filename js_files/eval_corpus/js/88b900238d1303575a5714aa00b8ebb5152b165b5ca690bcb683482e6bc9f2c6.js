
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /m\u0034*/mudsgiy;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = a4.constructor;
FuzzerInjectionPoint(5);
    try { v7(v1, F2); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(Int16Array);
FuzzerInjectionPoint(8);