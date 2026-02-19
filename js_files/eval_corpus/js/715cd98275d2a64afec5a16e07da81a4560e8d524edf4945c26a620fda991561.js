
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2) {
FuzzerInjectionPoint(3);
        function F3(a5) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        F3();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C0();
FuzzerInjectionPoint(10);
const t9 = constructor().Intl.Collator;
FuzzerInjectionPoint(11);
const v12 = t9();
FuzzerInjectionPoint(12);
try { v12.compare(v12, v7); } catch (e) {}