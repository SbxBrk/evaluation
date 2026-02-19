
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        return 647512162n;
FuzzerInjectionPoint(4);
    }

    static {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            new this(this, this, this, C1, Date);
FuzzerInjectionPoint(8);
        } catch(e8) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}