
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = Array();
FuzzerInjectionPoint(4);
        v4.push(Array);
FuzzerInjectionPoint(5);
        return v4.push(Uint8Array);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);