
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static set name(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v3 = new C0();
FuzzerInjectionPoint(6);
const t5 = v3.constructor;
FuzzerInjectionPoint(7);
const v5 = new t5();
FuzzerInjectionPoint(8);
v5.constructor.bind(C0);