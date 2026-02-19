
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = 5.0 <= 5.0;
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        a8.name;
FuzzerInjectionPoint(5);
        const v10 = {};
FuzzerInjectionPoint(6);
        v10.b = v10;
FuzzerInjectionPoint(7);
        v10.b = v4;
FuzzerInjectionPoint(8);
        const v11 = {};
FuzzerInjectionPoint(9);
        v11.b = v11;
FuzzerInjectionPoint(10);
        v11.b = v4;
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5(a2, v4, f0);
FuzzerInjectionPoint(14);
    return a1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(18);
        const v17 = this.e;
FuzzerInjectionPoint(19);
        v17(v17, C13);
FuzzerInjectionPoint(20);
        this.e();
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
        f0();
FuzzerInjectionPoint(23);
    }

    e = f0;

}
FuzzerInjectionPoint(26);
new C13();