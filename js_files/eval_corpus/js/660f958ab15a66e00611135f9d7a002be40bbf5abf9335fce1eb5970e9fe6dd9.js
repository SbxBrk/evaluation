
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
        f10(f6, f10(4294967296, a8, f10), f6);
FuzzerInjectionPoint(12);
        return a8;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f6(f6, f6);
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
    return v5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f1(C0, C0);
FuzzerInjectionPoint(19);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(21);
        f1(this, v20);
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
        f1(this, v20);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C21(C0, C0);