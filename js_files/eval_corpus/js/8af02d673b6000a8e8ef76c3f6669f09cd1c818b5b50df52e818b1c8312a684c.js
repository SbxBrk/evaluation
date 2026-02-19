
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,-168.12221336515472,1.7976931348623157e+308,-645304.6166479,0.7979796234793373,-Infinity,0.9397926773028178,1e-15];
FuzzerInjectionPoint(2);
const v1 = v0.__proto__;
FuzzerInjectionPoint(3);
const v4 = new Float32Array(4);
FuzzerInjectionPoint(4);
v4.fill(v1);
FuzzerInjectionPoint(5);
const v7 = new Int16Array(v0, 4, 4);
FuzzerInjectionPoint(6);
const v8 = [Int16Array,Int16Array];
FuzzerInjectionPoint(7);
function f9(a10, a11) {
FuzzerInjectionPoint(8);
    a10[16];
FuzzerInjectionPoint(9);
    return 4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(13);
        this.e(v8);
FuzzerInjectionPoint(14);
        this.e(a15);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(16);
        f9(this);
FuzzerInjectionPoint(17);
    }

    e = f9;

}
FuzzerInjectionPoint(20);
new C13(v7);