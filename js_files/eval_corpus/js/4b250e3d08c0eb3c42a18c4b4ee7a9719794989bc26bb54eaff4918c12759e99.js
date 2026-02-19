
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1000);
FuzzerInjectionPoint(2);
let v3 = -3.0;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    v2[8] += v3;
FuzzerInjectionPoint(5);
    v3 = -1922237579;
FuzzerInjectionPoint(6);
    return Uint8ClampedArray;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v2, Uint8ClampedArray);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        this.e(a11, 1000, f4, f4, C9);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
    }

    e = f4;

}
FuzzerInjectionPoint(16);
new C9();
FuzzerInjectionPoint(17);
new C9();