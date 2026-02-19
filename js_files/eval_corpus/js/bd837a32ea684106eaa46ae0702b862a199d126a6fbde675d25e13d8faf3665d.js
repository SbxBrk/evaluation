
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

    static {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            this.o(f0, this, C1, this, C1);
FuzzerInjectionPoint(8);
        } catch(e4) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

    static #d;

}