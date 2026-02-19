
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    toString(a4) {
FuzzerInjectionPoint(6);
        return F0;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v5 = new C2();
FuzzerInjectionPoint(10);
const v9 = constructor(constructor, constructor, C2).Intl.Locale;
FuzzerInjectionPoint(11);
try { new v9(v5); } catch (e) {}