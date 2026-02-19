
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
            [v4];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v2[9] ^= 22005;
FuzzerInjectionPoint(8);
        return v2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    return 22005;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);