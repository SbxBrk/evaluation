
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #o(a3, a4) {
FuzzerInjectionPoint(3);
        return "value";
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = 70 + C1;
FuzzerInjectionPoint(7);
v6.link(v6);