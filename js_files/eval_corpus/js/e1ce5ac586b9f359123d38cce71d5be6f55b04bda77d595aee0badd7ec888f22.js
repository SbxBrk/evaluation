
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Map(a1);
FuzzerInjectionPoint(3);
    const v5 = v4.values();
FuzzerInjectionPoint(4);
    try { v5.take(v5); } catch (e) {}
FuzzerInjectionPoint(5);
    const v9 = Math.log2(/0s4L/usy);
FuzzerInjectionPoint(6);
    v9 + v9;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(12);
        this.e();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
    }

    e = f0;

}
FuzzerInjectionPoint(17);
const v17 = new C12();
FuzzerInjectionPoint(18);
new C12(v17, C12);