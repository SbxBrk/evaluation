
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9, a10) {
FuzzerInjectionPoint(2);
    const v13 = new Int8Array(3533);
FuzzerInjectionPoint(3);
    const v14 = v13[3133];
FuzzerInjectionPoint(4);
    const v15 = v14 * v14;
FuzzerInjectionPoint(5);
    v15 / v15;
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return ({}).a;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v22 = f8();
FuzzerInjectionPoint(10);
class C23 {

    constructor(a25, a26) {
FuzzerInjectionPoint(12);
        this.e(f8);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(14);
    }

    e = f8;

}
FuzzerInjectionPoint(17);
new C23(f8, 49270);
FuzzerInjectionPoint(18);
new C23(C23, v22);