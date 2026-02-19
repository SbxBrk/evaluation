
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    let v7 = a5.length;
FuzzerInjectionPoint(5);
    v7--;
FuzzerInjectionPoint(6);
    -a5;
FuzzerInjectionPoint(7);
    return Uint32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(v1);
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(12);
        this.e(v3);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
        f4(this);
FuzzerInjectionPoint(15);
    }

    e = f4;

}
FuzzerInjectionPoint(18);
new C11(f4, v1);