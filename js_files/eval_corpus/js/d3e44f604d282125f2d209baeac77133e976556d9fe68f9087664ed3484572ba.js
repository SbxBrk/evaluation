
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    v3[9] = 268435441;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        v3[9] ^= 22005;
FuzzerInjectionPoint(6);
        return v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new Uint16Array();
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return 268435441;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);