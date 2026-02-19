
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
class C2 {

    p(a4, a5) {
FuzzerInjectionPoint(4);
        a5.getTimezoneOffset();
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C2();
FuzzerInjectionPoint(8);
v7.p(v1, v1);