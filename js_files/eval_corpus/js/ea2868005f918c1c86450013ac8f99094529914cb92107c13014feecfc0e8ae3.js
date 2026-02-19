
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return a4.toString(f3, a5, Int8Array, a4)[2] <= "split";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(C2);
FuzzerInjectionPoint(7);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(9);
        this.e(Int8Array);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
        f3(this);
FuzzerInjectionPoint(12);
    }

    e = f3;

}
FuzzerInjectionPoint(15);
new C10();