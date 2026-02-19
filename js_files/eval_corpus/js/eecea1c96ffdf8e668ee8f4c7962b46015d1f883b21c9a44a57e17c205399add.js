
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        Array();
FuzzerInjectionPoint(5);
        v1++;
FuzzerInjectionPoint(6);
    } while ((() => {
FuzzerInjectionPoint(7);
            const v6 = v1 < 8;
FuzzerInjectionPoint(8);
            v6 || v6;
FuzzerInjectionPoint(9);
            return v6;
FuzzerInjectionPoint(10);
        })())
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);