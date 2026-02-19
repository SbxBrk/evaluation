
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        const v4 = 257 < 3;
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            const v8 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(6);
            const v10 = (v4 !== v8) ^ v8;
FuzzerInjectionPoint(7);
            function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(8);
                %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
                return f1;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return f11(v10);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f5();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return 257;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);