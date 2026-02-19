
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    const v12 = BigInt.asUintN(10, -4873n);
FuzzerInjectionPoint(8);
    v12 - v12;
FuzzerInjectionPoint(9);
    a7[2];
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(C5);
FuzzerInjectionPoint(13);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(15);
        this.e(f0);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
        f6(this);
FuzzerInjectionPoint(18);
    }

    e = f6;

}
FuzzerInjectionPoint(21);
new C16();