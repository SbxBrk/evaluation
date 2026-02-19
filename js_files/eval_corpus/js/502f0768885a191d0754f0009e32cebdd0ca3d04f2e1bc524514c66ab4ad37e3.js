
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ("function")[2];
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v5 = [11,-46062,11,8402];
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            v5 === v5[64];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return 64;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    v2 == v2;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);