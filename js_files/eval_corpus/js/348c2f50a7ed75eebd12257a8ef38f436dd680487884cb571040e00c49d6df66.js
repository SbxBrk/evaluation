
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        const v2 = new this();
FuzzerInjectionPoint(4);
        try { v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    }

    constructor(a5, a6) {
FuzzerInjectionPoint(7);
        eval(a5);
FuzzerInjectionPoint(8);
    }

    static 64;

}