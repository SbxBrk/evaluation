
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 4096 + 4096;
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    try { new a7(a6, WeakMap, v2); } catch (e) {}
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(a8).normalize();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v15 = new F4(v2, v2, WeakMap, v2);
FuzzerInjectionPoint(10);
const t9 = v15.constructor;
FuzzerInjectionPoint(11);
new t9(C3, F4);