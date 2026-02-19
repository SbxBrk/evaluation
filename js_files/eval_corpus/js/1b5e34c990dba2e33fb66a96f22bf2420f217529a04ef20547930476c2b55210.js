
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return a3[2147483649];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e(a8);
FuzzerInjectionPoint(8);
        f2(this);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
        f2(this);
FuzzerInjectionPoint(11);
    }

    e = f2;

}
FuzzerInjectionPoint(14);
new C6(v1);