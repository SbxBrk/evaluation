
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Date();
FuzzerInjectionPoint(3);
    v4.getMinutes();
FuzzerInjectionPoint(4);
    return Date;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0);
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        this.e();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C7();
FuzzerInjectionPoint(15);
new C7(C7, f0);