
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
const v3 = new Int16Array(v1, Int16Array);
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5.byteOffset;
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        this.e(v1);
FuzzerInjectionPoint(10);
        this.e(a10);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
        f4(this);
FuzzerInjectionPoint(13);
    }

    e = f4;

}
FuzzerInjectionPoint(16);
new C8(v3);