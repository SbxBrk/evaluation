
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
class C3 {

    p(a5, a6) {
FuzzerInjectionPoint(4);
        a5.setUTCHours(a6, Date, Int16Array, Date);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v8 = new C3();
FuzzerInjectionPoint(8);
v8.p(v2);