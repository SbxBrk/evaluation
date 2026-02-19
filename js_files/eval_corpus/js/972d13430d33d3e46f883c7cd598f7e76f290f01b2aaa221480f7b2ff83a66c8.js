
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            ~256;
FuzzerInjectionPoint(4);
            return [-4294967297, 256];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v12 = Math.constructor;
FuzzerInjectionPoint(8);
            const v13 = v12.is(i7, -0.0);
FuzzerInjectionPoint(9);
            v12.entries(Int16Array).toSpliced(v13);
FuzzerInjectionPoint(10);
            return i8 % i8;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v21 = f0();
FuzzerInjectionPoint(17);
f0(v21, v21, f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();