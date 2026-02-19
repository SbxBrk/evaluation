
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    const v5 = a3 ?? a3;
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        return v5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6.caller = f6;
FuzzerInjectionPoint(8);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(10);
            class C18 {

            }
FuzzerInjectionPoint(12);
            `bigint${Math}b${C18}boolean`;
FuzzerInjectionPoint(13);
            return v5;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f14();
FuzzerInjectionPoint(16);
        function f22(a23) {
FuzzerInjectionPoint(17);
            return a13;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f22.g = f22;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v24 = f10(f10, f10, f10);
FuzzerInjectionPoint(22);
    f10(f10, v24, f10(f10, f10, v24));
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v27 = f0(f0, f0, f0);
FuzzerInjectionPoint(25);
f0(v27, f0, v27);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();