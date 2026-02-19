
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = a3.toString()[2];
FuzzerInjectionPoint(5);
    v6 == v6;
FuzzerInjectionPoint(6);
    return Int8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(C1);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        this.e(Int8Array);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2(this);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C9(f2, Int8Array);