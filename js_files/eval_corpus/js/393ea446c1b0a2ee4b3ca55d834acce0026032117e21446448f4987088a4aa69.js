
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0];
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        a3[5] = a5;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1(v0);
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    return v0.pop();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
f8();