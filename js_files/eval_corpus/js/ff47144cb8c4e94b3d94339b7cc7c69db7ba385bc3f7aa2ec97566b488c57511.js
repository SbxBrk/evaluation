
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v8 = new Uint16Array(6);
FuzzerInjectionPoint(3);
    let v9 = v8[3];
FuzzerInjectionPoint(4);
    const v11 = Math.sign();
FuzzerInjectionPoint(5);
    const v12 = v11 | v11;
FuzzerInjectionPoint(6);
    const v18 = {

        ["a"](a14, a15, a16, a17) {
FuzzerInjectionPoint(8);
            v9 = f2;
FuzzerInjectionPoint(9);
            const t0 = 1756;
FuzzerInjectionPoint(10);
            t0.buffer &= v12;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return 1756;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(f2(Uint16Array, 1756, 1756), 1756, f2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();