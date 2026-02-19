
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(4);
    f2(v0, v0, f2, a4);
FuzzerInjectionPoint(5);
    v0 = 0.1448691127490499;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a6 > a9;
FuzzerInjectionPoint(8);
        return a11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(0.1448691127490499, f2, f2, f2).toArray();
FuzzerInjectionPoint(13);