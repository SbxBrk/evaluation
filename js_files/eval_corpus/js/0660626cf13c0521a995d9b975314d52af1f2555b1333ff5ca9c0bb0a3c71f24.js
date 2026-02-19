
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    a3.isPrototypeOf(a3);
FuzzerInjectionPoint(7);
    const v6 = [512,37798,1484294510,-6300,-10,-536870912,-61478,2147483648];
FuzzerInjectionPoint(8);
    const v7 = v6.e;
FuzzerInjectionPoint(9);
    const v9 = new Float32Array(v6, a4, a4);
FuzzerInjectionPoint(10);
    v9[905] = v7;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(C1);
FuzzerInjectionPoint(14);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(16);
        this.e(C0);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
    }

    e = f2;

}
FuzzerInjectionPoint(21);
const v16 = new C11(C0, C0);
FuzzerInjectionPoint(22);
new C11(v16, f2);