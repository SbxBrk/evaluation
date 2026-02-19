
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(3);
        function f12(a13, a14) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        function f15(a16) {
FuzzerInjectionPoint(6);
            const v17 = !f15;
FuzzerInjectionPoint(7);
            %VerifyType(f12);
FuzzerInjectionPoint(8);
            [v17];
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f15();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);