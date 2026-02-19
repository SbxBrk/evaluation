
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = 65536n << 65536n;
FuzzerInjectionPoint(3);
    return v4 > v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        this.e(a9, a9);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
    }

    e = f0;

}
FuzzerInjectionPoint(13);
new C7(v6, f0);
FuzzerInjectionPoint(14);
new C7();