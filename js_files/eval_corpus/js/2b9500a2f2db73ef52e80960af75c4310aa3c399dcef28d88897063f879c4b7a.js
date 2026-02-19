
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5.length = v3;
FuzzerInjectionPoint(5);
    a5.length;
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v1);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        this.e(v3);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
        f4(this);
FuzzerInjectionPoint(14);
    }

    e = f4;

}
FuzzerInjectionPoint(17);
new C9();