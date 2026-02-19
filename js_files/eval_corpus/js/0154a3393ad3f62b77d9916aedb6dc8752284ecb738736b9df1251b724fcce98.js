
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        return v3.push(~f4);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(15);
        this.e(f0);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
const v17 = new C12(C12, C12);
FuzzerInjectionPoint(21);
const v18 = new C12();
FuzzerInjectionPoint(22);
v18.e(C12, f0, v18, v17);