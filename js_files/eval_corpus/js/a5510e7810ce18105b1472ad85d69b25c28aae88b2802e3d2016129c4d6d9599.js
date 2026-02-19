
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
    const v13 = ("undefined").constructor.fromCharCode(a8);
FuzzerInjectionPoint(8);
    v13.normalize().replaceAll(v13);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = new F4();
FuzzerInjectionPoint(11);
const t10 = v16.constructor;
FuzzerInjectionPoint(12);
new t10(C3, F4);