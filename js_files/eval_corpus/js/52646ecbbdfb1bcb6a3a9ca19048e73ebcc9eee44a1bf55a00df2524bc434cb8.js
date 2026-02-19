
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const t3 = true.constructor;
FuzzerInjectionPoint(5);
    const v9 = new t3(v0);
FuzzerInjectionPoint(6);
    JSON.stringify({ type: v9 });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(F2, F2, true, v0);
FuzzerInjectionPoint(9);