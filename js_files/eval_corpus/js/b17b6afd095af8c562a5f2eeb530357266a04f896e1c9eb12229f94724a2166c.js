
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 2;
FuzzerInjectionPoint(3);
    const v5 = --v4;
FuzzerInjectionPoint(4);
    for (let i7 = 0, i8 = v5;

        i8;

        (() => {
FuzzerInjectionPoint(7);
            const v11 = v4 / i8;
FuzzerInjectionPoint(8);
            const v15 = new Int32Array(--i8 | v11, v11);
FuzzerInjectionPoint(9);
            v15[8] = v15;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0, f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();