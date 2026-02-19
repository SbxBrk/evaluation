
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array(v1);
FuzzerInjectionPoint(3);
const v5 = new Int16Array(v1, v1, Int16Array);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    Math.constructor.entries(Int16Array);
FuzzerInjectionPoint(6);
    return a7.byteOffset;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(v1);
FuzzerInjectionPoint(9);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(11);
        this.e(v3);
FuzzerInjectionPoint(12);
        this.e(a16);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
        f6(this);
FuzzerInjectionPoint(15);
    }

    e = f6;

}
FuzzerInjectionPoint(18);
new C14(v5);