
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [f0,Infinity,-2.220446049250313e-16];
FuzzerInjectionPoint(5);
class C5 extends Set {

    constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
        super(v3);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C5(Set, Set, Set, -2.220446049250313e-16);