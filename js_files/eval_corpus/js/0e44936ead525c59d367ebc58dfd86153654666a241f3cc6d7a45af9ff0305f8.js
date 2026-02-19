
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(3);
        const v14 = {

            [a8](a12, a13) {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        v14.includes = a10;
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(Float32Array, 9007199254740991, 257);
FuzzerInjectionPoint(11);
    f7(f0, a3, Float32Array);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0(f0, f0, f0), f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();