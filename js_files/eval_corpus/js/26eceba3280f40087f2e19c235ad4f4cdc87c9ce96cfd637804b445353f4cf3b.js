
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        this[-2] = this;
FuzzerInjectionPoint(4);
        delete this[-2];
FuzzerInjectionPoint(5);
        try { this.toUTCString(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}