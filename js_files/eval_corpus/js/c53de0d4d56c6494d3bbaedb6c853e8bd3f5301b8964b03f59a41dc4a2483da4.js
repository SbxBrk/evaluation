
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return false;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    constructor(a4, a5) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        try { this[false](); } catch (e) {}
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2();