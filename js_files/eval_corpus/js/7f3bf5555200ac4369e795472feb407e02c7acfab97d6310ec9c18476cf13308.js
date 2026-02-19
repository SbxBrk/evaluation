
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    #g = 279626680;

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        this.#g *= "boolean";
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(279626680, 279626680);
FuzzerInjectionPoint(8);
new C2();