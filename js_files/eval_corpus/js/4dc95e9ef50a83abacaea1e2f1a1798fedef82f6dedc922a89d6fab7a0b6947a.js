
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    let v5 = 2;
FuzzerInjectionPoint(4);
    const v6 = --v5;
FuzzerInjectionPoint(5);
    for (let i8 = 0, i9 = v6;

        i9;

        (() => {
FuzzerInjectionPoint(8);
            const v12 = v5 & i9;
FuzzerInjectionPoint(9);
            --i9;
FuzzerInjectionPoint(10);
            const v15 = new Int32Array(v12);
FuzzerInjectionPoint(11);
            v15[8] = v15;
FuzzerInjectionPoint(12);
        })()) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();