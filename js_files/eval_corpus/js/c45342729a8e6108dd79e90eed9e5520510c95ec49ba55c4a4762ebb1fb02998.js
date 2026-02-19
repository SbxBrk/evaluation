
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        return `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3(f3());
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f0(f0, f0);
FuzzerInjectionPoint(9);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        this.e(f0, a15, a15, v11, a15);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
    }

    e = f0;

}
FuzzerInjectionPoint(16);
const v17 = new C12();
FuzzerInjectionPoint(17);
v17.e();