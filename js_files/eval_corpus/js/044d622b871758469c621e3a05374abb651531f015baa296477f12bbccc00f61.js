
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = Array(1270);
FuzzerInjectionPoint(5);
class C4 extends f0 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        Array[v3];
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C4();
FuzzerInjectionPoint(12);
new C4();