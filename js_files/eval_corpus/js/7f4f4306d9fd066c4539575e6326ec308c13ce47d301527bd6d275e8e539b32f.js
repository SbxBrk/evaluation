
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = -27319, i7 = 256;

        (() => {
FuzzerInjectionPoint(4);
            const v11 = Math.constructor;
FuzzerInjectionPoint(5);
            const v12 = v11.is(i6, -0.0);
FuzzerInjectionPoint(6);
            v11.entries(Int16Array).toSpliced(v12);
FuzzerInjectionPoint(7);
            return i7 % i7;
FuzzerInjectionPoint(8);
        })();

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v21 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v21, f0, f0);