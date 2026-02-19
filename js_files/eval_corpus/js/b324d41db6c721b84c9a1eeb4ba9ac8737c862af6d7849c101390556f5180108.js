
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        v6.flavor = a3;
FuzzerInjectionPoint(5);
        gc(v6);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C1("lastIndexOf");