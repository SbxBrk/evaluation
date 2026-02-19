
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 {

    static {
FuzzerInjectionPoint(5);
        const v5 = new Proxy(this, { construct: f0 });
FuzzerInjectionPoint(6);
        try { new v5(); } catch (e) {}
FuzzerInjectionPoint(7);
    }

}