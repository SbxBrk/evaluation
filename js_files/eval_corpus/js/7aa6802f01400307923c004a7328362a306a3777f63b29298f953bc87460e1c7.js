
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
let v1 = v0.isPrototypeOf(v0, v0);
FuzzerInjectionPoint(3);
function F2() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    ++v1;
FuzzerInjectionPoint(6);
    Math.cosh(v1);
FuzzerInjectionPoint(7);
    const v7 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F2();
FuzzerInjectionPoint(11);