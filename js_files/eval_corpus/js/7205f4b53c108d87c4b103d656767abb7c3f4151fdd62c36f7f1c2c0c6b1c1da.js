
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString() {
FuzzerInjectionPoint(3);
        super[this];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v3 = new C0();
FuzzerInjectionPoint(7);
try { v3.toString(v3, C0, C0); } catch (e) {}