
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        let v4 = -0.0;
FuzzerInjectionPoint(7);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
            v4++;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v7 = f1();
FuzzerInjectionPoint(13);
    f1();
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);