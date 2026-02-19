
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    ++Uint8Array;
FuzzerInjectionPoint(5);
    const v7 = 10 ^ Uint8Array;
FuzzerInjectionPoint(6);
    v7 * v7;
FuzzerInjectionPoint(7);
    a3[16] = a3;
FuzzerInjectionPoint(8);
    a4[16];
FuzzerInjectionPoint(9);
    a4[16] = a4;
FuzzerInjectionPoint(10);
    a3[16] = a3;
FuzzerInjectionPoint(11);
    return C1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(C1, C1);
FuzzerInjectionPoint(14);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(16);
        const t15 = this.e;
FuzzerInjectionPoint(17);
        t15(f2, this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
    }

    e = f2;

}
FuzzerInjectionPoint(22);
new C11();
FuzzerInjectionPoint(23);
new C11();