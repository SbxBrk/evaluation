
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            Math.g = Math;
FuzzerInjectionPoint(5);
            const v7 = Math.asinh(i4);
FuzzerInjectionPoint(6);
            const t2 = (1790).constructor.bind(v7);
FuzzerInjectionPoint(7);
            t2(Float64Array);
FuzzerInjectionPoint(8);
            return i4;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
v16();