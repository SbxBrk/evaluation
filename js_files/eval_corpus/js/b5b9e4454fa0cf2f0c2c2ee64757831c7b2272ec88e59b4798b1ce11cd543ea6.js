
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.constructor;
FuzzerInjectionPoint(3);
    const v7 = v6.is(a4, -0.0);
FuzzerInjectionPoint(4);
    v6.entries(Int16Array).toSpliced(v7);
FuzzerInjectionPoint(5);
    return Math;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f2();
FuzzerInjectionPoint(8);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
        f2(v10, -0.0);
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
new C11();