
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static 6 = 1.0500911507840616e+308;

}
FuzzerInjectionPoint(4);
const v3 = ({}).constructor;
FuzzerInjectionPoint(5);
v3.preventExtensions(C1);
FuzzerInjectionPoint(6);
v3.entries(C1);