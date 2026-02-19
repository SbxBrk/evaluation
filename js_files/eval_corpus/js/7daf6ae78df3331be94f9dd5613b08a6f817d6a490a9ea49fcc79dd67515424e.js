
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
const v5 = new Int16Array();
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7.byteOffset;
FuzzerInjectionPoint(6);
    return Float64Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(v1);
FuzzerInjectionPoint(9);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(11);
        this.e(v3);
FuzzerInjectionPoint(12);
        this.e(a13);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
        f6(this);
FuzzerInjectionPoint(15);
    }

    e = f6;

}
FuzzerInjectionPoint(18);
new C11(v5);