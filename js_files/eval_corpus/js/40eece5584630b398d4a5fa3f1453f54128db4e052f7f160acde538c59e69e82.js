
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 extends f3 {

    }
FuzzerInjectionPoint(7);
    const v5 = new C4();
FuzzerInjectionPoint(8);
    const v6 = { ...v5 };
FuzzerInjectionPoint(9);
    return C4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0);
FuzzerInjectionPoint(12);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(14);
        const t13 = this.e;
FuzzerInjectionPoint(15);
        t13(C8);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
const v14 = new C8();
FuzzerInjectionPoint(21);
new C8(C8, v14);