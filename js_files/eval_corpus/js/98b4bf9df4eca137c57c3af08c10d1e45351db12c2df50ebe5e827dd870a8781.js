
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a3[16];
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
            const v14 = {};
FuzzerInjectionPoint(9);
            return `bigint${v14}-2${v14}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f10(f6, f10(), f6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6(f6, f6);
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
    return v5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f1(C0, C0);
FuzzerInjectionPoint(18);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(20);
        f1(this, v20);
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
        f1(this, v20);
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C21(C0, f1);