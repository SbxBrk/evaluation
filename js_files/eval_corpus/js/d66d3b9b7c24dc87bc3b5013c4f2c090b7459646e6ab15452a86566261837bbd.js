
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    +v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e();
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
        f2();
FuzzerInjectionPoint(11);
    }

    e = f2;

}
FuzzerInjectionPoint(14);
new C6();