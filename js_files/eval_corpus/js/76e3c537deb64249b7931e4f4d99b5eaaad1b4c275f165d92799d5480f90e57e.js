
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(3);
    v3[2] = v3;
FuzzerInjectionPoint(4);
    Math.asin(Math);
FuzzerInjectionPoint(5);
    let e = v3;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0);
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(11);
        const t10 = this.e;
FuzzerInjectionPoint(12);
        t10();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
    }

    e = f0;

}
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
new C8();