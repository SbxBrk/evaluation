
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    m(a4, a5) {
FuzzerInjectionPoint(3);
        let {"g":v6,} = this;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v23 = Date().constructor;
FuzzerInjectionPoint(7);
try { v23.fromCodePoint(Math); } catch (e) {}