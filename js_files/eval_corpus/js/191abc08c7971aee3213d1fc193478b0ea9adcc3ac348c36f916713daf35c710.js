
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    constructor(a4, a5) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        super.length = -9007199254740992;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
try { new C2(C2, f1); } catch (e) {}