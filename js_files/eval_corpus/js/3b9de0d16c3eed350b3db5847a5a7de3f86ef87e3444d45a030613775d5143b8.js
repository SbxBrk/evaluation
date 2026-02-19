
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Math.trunc(a1);
FuzzerInjectionPoint(3);
    const v5 = [-865879.4747004735];
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        [v6];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v5[9] ^= v4;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        const v13 = t11(f0, a10);
FuzzerInjectionPoint(14);
        f0(v13, this);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
        f0(a10, v13);
FuzzerInjectionPoint(17);
    }

    e = f0;

}
FuzzerInjectionPoint(20);
new C8();