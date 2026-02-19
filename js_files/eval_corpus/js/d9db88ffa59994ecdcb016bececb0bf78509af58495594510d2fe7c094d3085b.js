
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f2(a3, a4) {
FuzzerInjectionPoint(4);
            function f5() {
FuzzerInjectionPoint(5);
                return f0;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            f5.length = f5;
FuzzerInjectionPoint(8);
            return f2;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f2();
FuzzerInjectionPoint(11);
        const v8 = Math.log();
FuzzerInjectionPoint(12);
        v8 << v8;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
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