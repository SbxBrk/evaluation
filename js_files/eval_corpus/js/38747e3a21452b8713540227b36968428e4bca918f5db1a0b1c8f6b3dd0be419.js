
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = Array(512);
FuzzerInjectionPoint(3);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v9 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v9(a7, a8, a6); } catch (e) {}
FuzzerInjectionPoint(7);
    a8.pop(a8, v3, v0);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F4(v0, v3, v0);
FuzzerInjectionPoint(10);