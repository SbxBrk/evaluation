
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = new Uint32Array(16);
FuzzerInjectionPoint(3);
    v4[1] ^= 65535;
FuzzerInjectionPoint(4);
    for (let i7 = (() => {
FuzzerInjectionPoint(5);
            const v5 = {};
FuzzerInjectionPoint(6);
            return 0;
FuzzerInjectionPoint(7);
        })();

        i7 < 8;

        i7++) {
FuzzerInjectionPoint(10);
        v4[i7] = i7;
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