
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        new a6(a6);
FuzzerInjectionPoint(4);
        return 0.6605149937330983;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(0.6605149937330983, Array);
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f3();
FuzzerInjectionPoint(10);
v10(v10, Float32Array);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);