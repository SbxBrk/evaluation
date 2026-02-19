
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    a4.toString()[2] == "pzCcB";
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(7);
        this.e(0);
FuzzerInjectionPoint(8);
        this.e(Int8Array);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
        f3(this);
FuzzerInjectionPoint(11);
    }

    e = f3;

}
FuzzerInjectionPoint(14);
new C9(C9, Int8Array);