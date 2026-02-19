
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    ["m"] = "m";

    constructor(a3) {
FuzzerInjectionPoint(4);
        a3 in this;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1("m");
FuzzerInjectionPoint(8);
new C1();