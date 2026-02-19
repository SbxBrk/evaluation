
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v9 = (4.0 / (-4294967297 & a2)) << a2;
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
        function f10() {
FuzzerInjectionPoint(5);
            return f10;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const t7 = 13;
FuzzerInjectionPoint(9);
    t7.b = v9;
FuzzerInjectionPoint(10);
    return 4.0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f1();
FuzzerInjectionPoint(13);
f1(v11, f1, v11);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);