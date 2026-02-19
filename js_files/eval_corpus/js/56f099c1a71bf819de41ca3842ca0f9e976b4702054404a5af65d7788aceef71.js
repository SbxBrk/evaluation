
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = -3115n + -3115n;
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    -v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        this.e(a11, a11, C8, a10);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
const v13 = new C8();
FuzzerInjectionPoint(15);
new C8(v13, C8);