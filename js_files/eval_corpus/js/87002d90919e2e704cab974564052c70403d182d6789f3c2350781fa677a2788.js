
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a1.isPrototypeOf(a2);
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4.e = f4;
FuzzerInjectionPoint(7);
    const v7 = Math.log2(Map);
FuzzerInjectionPoint(8);
    v7 | v7;
FuzzerInjectionPoint(9);
    [f4];
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f0(f0);
FuzzerInjectionPoint(13);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(15);
        try { this.e(); } catch (e) {}
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
const v16 = new C11(v10, C11);
FuzzerInjectionPoint(21);
new C11(v16, v16);