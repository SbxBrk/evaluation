
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            class C9 {

            }
FuzzerInjectionPoint(6);
            C9.bind();
FuzzerInjectionPoint(7);
            Math.tanh(a7);
FuzzerInjectionPoint(8);
            return Math.sin(Math);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(f5, f5(f5, f5));
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = f3(f3);
FuzzerInjectionPoint(15);
    v16(f0, a2, v16, v16);
FuzzerInjectionPoint(16);
    return a2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v18 = f0(f0, f0);
FuzzerInjectionPoint(19);
f0(f0, f0);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v18, v18);