
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -5.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = new Float32Array(4);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7[1] = v0;
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        this.e(v4);
FuzzerInjectionPoint(11);
        this.e(Int16Array);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
        f6(this);
FuzzerInjectionPoint(14);
    }

    e = f6;

}
FuzzerInjectionPoint(17);
new C9();