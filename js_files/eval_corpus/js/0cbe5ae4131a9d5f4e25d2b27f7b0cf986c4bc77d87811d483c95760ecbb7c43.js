
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(209);
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    v2[3] /= 257;
FuzzerInjectionPoint(4);
    return f4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        f4(v2, f4);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
        f4();
FuzzerInjectionPoint(12);
    }

    e = f4;

}
FuzzerInjectionPoint(15);
new C7(257, C7);