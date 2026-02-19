
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    Float32Array.name = Float32Array;
FuzzerInjectionPoint(5);
    ({ 255: Float32Array })[255];
FuzzerInjectionPoint(6);
    v1[0].findIndex(f2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(v1, v0);
FuzzerInjectionPoint(9);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(11);
        this.e(a14);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2();
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C11();