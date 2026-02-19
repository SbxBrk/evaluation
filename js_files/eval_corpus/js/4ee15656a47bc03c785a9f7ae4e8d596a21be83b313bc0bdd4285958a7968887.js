
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    with (Date) {
FuzzerInjectionPoint(3);
        let v6;
FuzzerInjectionPoint(4);
        try { v6 = Math.expm1("-1274381039"); } catch (e) {}
FuzzerInjectionPoint(5);
        -v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1();
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        t11();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
const v15 = new C9();
FuzzerInjectionPoint(19);
v15.e(v15, v8, "-1274381039");