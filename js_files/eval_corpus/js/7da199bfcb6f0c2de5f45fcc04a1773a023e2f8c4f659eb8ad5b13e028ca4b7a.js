
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const v4 = new Uint32Array();
FuzzerInjectionPoint(3);
const v5 = new Float32Array(v4, v4, Int32Array);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7.length = v5;
FuzzerInjectionPoint(6);
    a7.length;
FuzzerInjectionPoint(7);
    return Uint32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6(v1);
FuzzerInjectionPoint(10);
f6(v4);
FuzzerInjectionPoint(11);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(13);
        this.e(v5);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
        f6(this);
FuzzerInjectionPoint(16);
    }

    e = f6;

}
FuzzerInjectionPoint(19);
new C12();