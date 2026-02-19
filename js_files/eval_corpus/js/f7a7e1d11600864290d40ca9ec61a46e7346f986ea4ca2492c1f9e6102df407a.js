
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    for (let i6 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v8 = i6 < 4;
FuzzerInjectionPoint(5);
            const t0 = "boolean";
FuzzerInjectionPoint(6);
            t0.length **= i6;
FuzzerInjectionPoint(7);
            Math.acosh(Uint8Array);
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        })();

        i6++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2("boolean", Uint8Array);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();