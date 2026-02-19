
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -3.0;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    let v4 = -1922237579;
FuzzerInjectionPoint(4);
    const v5 = v4++;
FuzzerInjectionPoint(5);
    const v6 = v5 + v5;
FuzzerInjectionPoint(6);
    try { v0(); } catch (e) {}
FuzzerInjectionPoint(7);
    return v0 = v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1(f1, f1);
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        this.e(a12, v8, this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
    }

    e = f1;

}
FuzzerInjectionPoint(17);
new C9();
FuzzerInjectionPoint(18);
new C9();