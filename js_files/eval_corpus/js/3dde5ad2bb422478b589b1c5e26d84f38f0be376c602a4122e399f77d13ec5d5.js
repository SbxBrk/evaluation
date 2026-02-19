
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(8);
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    v3[3] /= 64;
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        f4(64, 8);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
        f4();
FuzzerInjectionPoint(12);
    }

    e = f4;

}
FuzzerInjectionPoint(15);
new C7(Uint32Array, Uint32Array);