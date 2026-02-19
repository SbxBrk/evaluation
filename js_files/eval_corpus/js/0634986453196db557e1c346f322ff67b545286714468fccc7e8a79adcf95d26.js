
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(2519);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    a7[16] = v2;
FuzzerInjectionPoint(7);
    a7[16][1928];
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5(v4, C3);
FuzzerInjectionPoint(11);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(13);
        f5(a13, v4);
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
        f5(a13, v4);
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C11();