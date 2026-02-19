
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a3.toString()[2];
FuzzerInjectionPoint(3);
    v6 == v6;
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        a10(0);
FuzzerInjectionPoint(9);
        this.e(Int8Array);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
        f2(this);
FuzzerInjectionPoint(12);
    }

    e = f2;

}
FuzzerInjectionPoint(15);
new C8(f2);