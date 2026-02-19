
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = -3115n + -3115n;
FuzzerInjectionPoint(3);
    [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(4);
    Math.asin(Math);
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
    }

    e = f0;

}
FuzzerInjectionPoint(16);
const v15 = new C9(v8, v8);
FuzzerInjectionPoint(17);
const v16 = new C9(f0, C9);
FuzzerInjectionPoint(18);
v16.e(v15, v15, v16, f0, C9);