
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1++;
FuzzerInjectionPoint(4);
        let v3 = v1 - v1;
FuzzerInjectionPoint(5);
        v3--;
FuzzerInjectionPoint(6);
        let v5 = v3 << v3;
FuzzerInjectionPoint(7);
        v5++;
FuzzerInjectionPoint(8);
        v1 != v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);