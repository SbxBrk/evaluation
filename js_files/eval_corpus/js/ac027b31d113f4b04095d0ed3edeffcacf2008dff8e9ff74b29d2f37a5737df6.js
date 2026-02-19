
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

    static {
FuzzerInjectionPoint(6);
        try { this.m(f0, C1); } catch (e) {}
FuzzerInjectionPoint(7);
        ("0A").link(C1, this, this);
FuzzerInjectionPoint(8);
    }

    static [f0] = f0;

}