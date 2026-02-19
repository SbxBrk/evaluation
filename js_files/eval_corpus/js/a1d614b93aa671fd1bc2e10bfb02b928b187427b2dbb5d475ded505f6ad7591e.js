
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(3);
    v4[v4] %= -1000000000000.0;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f1(f1, f1);
FuzzerInjectionPoint(7);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(9);
        const v10 = this.e;
FuzzerInjectionPoint(10);
        v10(v10, -1000000000000.0);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    }

    e = f1;

}
FuzzerInjectionPoint(15);
const v12 = new C6(-1000000000000.0, v5);
FuzzerInjectionPoint(16);
new C6(f1, v12);