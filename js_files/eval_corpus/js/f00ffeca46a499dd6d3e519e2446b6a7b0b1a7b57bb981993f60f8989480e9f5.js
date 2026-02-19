
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            const v4 = v2[v3];
FuzzerInjectionPoint(6);
            v4 < v4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    f1();
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);