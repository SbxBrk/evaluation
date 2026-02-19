
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v5 = new Uint32Array(16);
FuzzerInjectionPoint(4);
        v5[1] ^= 65535;
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            Math.cosh(Float32Array);
FuzzerInjectionPoint(7);
            return v1;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);