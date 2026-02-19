
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,-168.12221336515472,1.7976931348623157e+308,-645304.6166479,0.7979796234793373,-Infinity,0.9397926773028178,1e-15];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(4);
FuzzerInjectionPoint(3);
const v5 = new Int16Array(v0);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7[1] = a7;
FuzzerInjectionPoint(6);
    const v9 = a7[16];
FuzzerInjectionPoint(7);
    v9 ?? v9;
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(12);
        this.e(v3);
FuzzerInjectionPoint(13);
        this.e(Int16Array);
FuzzerInjectionPoint(14);
        this.e(a13);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
        f6(this);
FuzzerInjectionPoint(17);
    }

    e = f6;

}
FuzzerInjectionPoint(20);
new C11(v5);