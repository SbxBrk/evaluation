
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return a4.toString()[2] == "o";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(6);
        this.e(0);
FuzzerInjectionPoint(7);
        this.e(Int8Array);
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
        f3(this);
FuzzerInjectionPoint(10);
    }

    e = f3;

}
FuzzerInjectionPoint(13);
new C9(f3, f3);