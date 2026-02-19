
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        ("-8318").concat("global", this);
FuzzerInjectionPoint(4);
        try { new a5(a5, "-8318", ..."-8318", a6); } catch (e) {}
FuzzerInjectionPoint(5);
    }

    [268435439] = "global";

}
FuzzerInjectionPoint(8);
new C3(C3);