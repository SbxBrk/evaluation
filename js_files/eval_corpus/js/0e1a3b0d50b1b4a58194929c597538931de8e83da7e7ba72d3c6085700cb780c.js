
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = [f3];
FuzzerInjectionPoint(6);
    for (const v5 in v4) {
FuzzerInjectionPoint(7);
        a1--;
FuzzerInjectionPoint(8);
        ~v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(14);
        this.e(a10, this, a11, C8, this);
FuzzerInjectionPoint(15);
        f0();
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
new C8();
FuzzerInjectionPoint(21);
new C8();