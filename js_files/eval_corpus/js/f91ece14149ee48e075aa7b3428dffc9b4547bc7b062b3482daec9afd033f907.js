
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0];
FuzzerInjectionPoint(2);
class C1 {

    static {
FuzzerInjectionPoint(4);
        const v3 = v0.__proto__;
FuzzerInjectionPoint(5);
        try { v3.reduce(this); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}