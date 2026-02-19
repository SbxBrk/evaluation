
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f0,null];
FuzzerInjectionPoint(5);
class C4 extends Set {

    constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
        super(v2);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C4(f0, null, Set, f0);