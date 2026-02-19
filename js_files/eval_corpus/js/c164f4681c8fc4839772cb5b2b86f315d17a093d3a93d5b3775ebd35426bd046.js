
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F0();
FuzzerInjectionPoint(5);
const v4 = {};
FuzzerInjectionPoint(6);
class C5 {

    valueOf(a7, a8, a9) {
FuzzerInjectionPoint(8);
        Object.defineProperty(a7, 9, { get: v3, set: v4 });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v10 = new C5();
FuzzerInjectionPoint(12);
try { v10.valueOf(v10); } catch (e) {}