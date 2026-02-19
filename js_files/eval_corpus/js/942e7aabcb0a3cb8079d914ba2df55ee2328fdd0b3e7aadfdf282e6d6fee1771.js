
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[]];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    let [v5,v6,v7] = v1;
FuzzerInjectionPoint(4);
    try { v5.findIndex(f2); } catch (e) {}
FuzzerInjectionPoint(5);
    v6 ?? v6;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, f2);
FuzzerInjectionPoint(9);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(11);
        this.e(this, a13, a14);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2();
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C11(C11, C11);