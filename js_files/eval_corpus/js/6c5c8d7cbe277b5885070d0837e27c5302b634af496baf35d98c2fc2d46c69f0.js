
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.toString();
FuzzerInjectionPoint(5);
    const v6 = v5[2];
FuzzerInjectionPoint(6);
    v6 <= v6;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(C1);
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        this.e(Int8Array);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
        f2(this);
FuzzerInjectionPoint(15);
    }

    e = f2;

}
FuzzerInjectionPoint(18);
new C9(C9, C9);