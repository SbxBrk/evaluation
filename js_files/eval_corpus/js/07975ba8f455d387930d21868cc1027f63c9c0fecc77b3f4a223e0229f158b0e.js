
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Float32Array.constructor = f5;
FuzzerInjectionPoint(6);
    const v6 = Float32Array.constructor;
FuzzerInjectionPoint(7);
    if (v6(v6, a2, v6, v6, f5)) {
FuzzerInjectionPoint(8);
        const t7 = {};
FuzzerInjectionPoint(9);
        t7.c = Float64Array;
FuzzerInjectionPoint(10);
    } else {
FuzzerInjectionPoint(11);
        const v11 = Array(122);
FuzzerInjectionPoint(12);
        v11[40] = v11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return Float32Array;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f1);
FuzzerInjectionPoint(17);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(19);
        this.e();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
    }

    e = f1;

}
FuzzerInjectionPoint(24);
Object.defineProperty(Float64Array, "a", { configurable: true, enumerable: true, get: f1, set: f1 });
FuzzerInjectionPoint(25);
const v18 = new C13(C13, C13);
FuzzerInjectionPoint(26);
const t25 = v18.e;
FuzzerInjectionPoint(27);
t25();