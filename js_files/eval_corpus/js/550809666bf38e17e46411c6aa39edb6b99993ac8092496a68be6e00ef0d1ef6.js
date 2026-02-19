
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 extends f3 {

    }
FuzzerInjectionPoint(7);
    const v5 = new C4();
FuzzerInjectionPoint(8);
    const v8 = {

        set e(a7) {
FuzzerInjectionPoint(10);
        },

        ...v5,

    };
FuzzerInjectionPoint(13);
    return C4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0);
FuzzerInjectionPoint(16);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(18);
        const t17 = this.e;
FuzzerInjectionPoint(19);
        t17();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
    }

    e = f0;

}
FuzzerInjectionPoint(24);
new C10(f0, C10);
FuzzerInjectionPoint(25);
new C10();