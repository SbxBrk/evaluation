
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4.toString(Int8Array, a4, a4, a4)[2] > "split";
FuzzerInjectionPoint(5);
    return Int8Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(C2);
FuzzerInjectionPoint(8);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(10);
        this.e(Int8Array);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3(this);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C10();