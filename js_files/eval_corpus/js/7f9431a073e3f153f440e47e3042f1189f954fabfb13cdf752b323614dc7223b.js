
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = undefined;
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            v5--;
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1(f0, f0, f1);
FuzzerInjectionPoint(11);
    f1();
FuzzerInjectionPoint(12);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = f0();
FuzzerInjectionPoint(17);
v11();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
v11();
FuzzerInjectionPoint(20);