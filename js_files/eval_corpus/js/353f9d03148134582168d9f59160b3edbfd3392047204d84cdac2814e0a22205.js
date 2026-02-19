
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        Array(122).indexOf();
FuzzerInjectionPoint(4);
        return 122;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Float32Array.constructor = f4;
FuzzerInjectionPoint(7);
    const t6 = Float32Array.constructor;
FuzzerInjectionPoint(8);
    t6();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(14);
        this.e();
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
    }

    e = f0;

}
FuzzerInjectionPoint(19);
new C12(f0, C12);
FuzzerInjectionPoint(20);
new C12();