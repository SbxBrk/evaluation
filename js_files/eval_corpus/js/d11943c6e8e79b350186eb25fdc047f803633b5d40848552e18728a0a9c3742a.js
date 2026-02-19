
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(3);
    v2[79] = 1;
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        v2[7];
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = f3(f0, f3, f3);
FuzzerInjectionPoint(9);
    v8.c = v8;
FuzzerInjectionPoint(10);
    f3(v8, 1, f0);
FuzzerInjectionPoint(11);
    return 1;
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