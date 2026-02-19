
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        for (const v5 in Reflect) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v6 = [a1,a1,a1,a1];
FuzzerInjectionPoint(7);
        const t5 = v3.toReversed;
FuzzerInjectionPoint(8);
        t5.toString = f0;
FuzzerInjectionPoint(9);
        class C8 {

        }
FuzzerInjectionPoint(11);
        v6();
FuzzerInjectionPoint(12);
        return C8;
FuzzerInjectionPoint(13);
    } catch(e10) {
FuzzerInjectionPoint(14);
    } finally {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(20);
        this.e();
FuzzerInjectionPoint(21);
        const v16 = this.e;
FuzzerInjectionPoint(22);
        const v17 = v16(C11, v16);
FuzzerInjectionPoint(23);
        v17.g = v17;
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
    }

    e = f0;

}
FuzzerInjectionPoint(28);
new C11();
FuzzerInjectionPoint(29);
new C11(f0, f0);