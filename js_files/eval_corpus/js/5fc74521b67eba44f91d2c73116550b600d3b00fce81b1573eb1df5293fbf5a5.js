
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = `f${f0}symbol`;
FuzzerInjectionPoint(6);
    const v5 = Uint8ClampedArray.from(257);
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
    const v6 = {};
FuzzerInjectionPoint(9);
    class C7 {

        constructor(a9, a10) {
FuzzerInjectionPoint(11);
            v6[392889986];
FuzzerInjectionPoint(12);
            const v12 = { h: v5 };
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return v3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f13(a14, a15) {
FuzzerInjectionPoint(18);
    const v16 = { get: f2 };
FuzzerInjectionPoint(19);
    v16.get(v16, f0, a15, f2, f13);
FuzzerInjectionPoint(20);
    const v18 = v16.get;
FuzzerInjectionPoint(21);
    v18();
FuzzerInjectionPoint(22);
    return v18;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f13(f13(), f13);