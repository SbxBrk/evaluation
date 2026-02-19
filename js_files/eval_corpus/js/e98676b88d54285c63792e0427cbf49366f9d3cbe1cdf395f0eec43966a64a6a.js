
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a4.length = a4;
FuzzerInjectionPoint(6);
    try { a5.fill(v1, a5, F2, a5, v1); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(v1, v1);
FuzzerInjectionPoint(9);