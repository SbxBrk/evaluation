
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
            const v11 = {};
FuzzerInjectionPoint(5);
            return `bigint${v11}-2${v11}x4Mx${4294967296}Osvx${f3}join`;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7(f3, f7(a2, f7, f0));
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3(f3, a2);
FuzzerInjectionPoint(10);
    return f3();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = f0(f0, f0);
FuzzerInjectionPoint(13);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(15);
        f0(a21, f0);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
        f0(this, a20);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C18(v17, f0);