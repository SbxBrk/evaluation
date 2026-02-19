
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v6 = this.constructor;

    try { new v6(C0, -1938273451n); } catch (e) {}

}

const v8 = new F2();
FuzzerInjectionPoint(9);
new F2(F2, v8);