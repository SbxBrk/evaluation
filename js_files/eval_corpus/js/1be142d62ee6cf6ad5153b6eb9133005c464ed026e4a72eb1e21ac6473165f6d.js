
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-0.9373726600436179];
FuzzerInjectionPoint(2);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(3);
    function f11(a12, a13) {
FuzzerInjectionPoint(4);
        function f15() {
FuzzerInjectionPoint(5);
            typeof growable;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f15();
FuzzerInjectionPoint(8);
        %OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(9);
        eval();
FuzzerInjectionPoint(10);
        return a8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f11();
FuzzerInjectionPoint(13);
    f11();
FuzzerInjectionPoint(14);
    return f11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7(Int8Array, Int8Array, 6);
FuzzerInjectionPoint(17);
const t15 = f7(f7(f7));
FuzzerInjectionPoint(18);
t15();
FuzzerInjectionPoint(19);