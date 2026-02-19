
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
class C2 {

    static n(a4, a5) {
FuzzerInjectionPoint(4);
        this.apply(this, v1);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { C2.n(C2, C2, C2, C2); } catch (e) {}