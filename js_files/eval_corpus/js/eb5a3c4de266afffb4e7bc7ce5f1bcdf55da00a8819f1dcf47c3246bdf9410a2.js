
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-268435456,-1,6];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = Array(4096);
FuzzerInjectionPoint(5);
    v9.fill(v0);
FuzzerInjectionPoint(6);
    JSON.stringify(v9);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2();
FuzzerInjectionPoint(9);