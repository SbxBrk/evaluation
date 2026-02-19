
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v5 = { 3735770665: -663532.7850352083, [0]: 8 };
FuzzerInjectionPoint(4);
        return 8;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
    const v8 = 65536n === 65536n;
FuzzerInjectionPoint(8);
    function f9() {
FuzzerInjectionPoint(9);
        const v10 = { b: v8 };
FuzzerInjectionPoint(10);
        return 0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9();
FuzzerInjectionPoint(13);
    return 8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);