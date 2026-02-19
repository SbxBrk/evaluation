
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = 2 << 2;
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        const v9 = v4 + 624027491;
FuzzerInjectionPoint(5);
        v9 + v9;
FuzzerInjectionPoint(6);
        return a7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C11 {

        constructor(a13, a14) {
FuzzerInjectionPoint(10);
            this.e(a13, this);
FuzzerInjectionPoint(11);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
        }

        e = f5;

    }
FuzzerInjectionPoint(15);
    new C11(v4, 2);
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(21);
        this.e();
FuzzerInjectionPoint(22);
        f0(f0, C18);
FuzzerInjectionPoint(23);
    }

    e = f0;

}
FuzzerInjectionPoint(26);
new C18();