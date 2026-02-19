
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    function f5(a6, a7) {
FuzzerInjectionPoint(6);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
            const v13 = {};
FuzzerInjectionPoint(8);
            return `bigint${v13}-2${v13}x4Mx${4294967296}Osvx${f1}sticky${4294967296}object`;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f9(f5, f9(), f5);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(18);
        f1();
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
        f1();
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C19();