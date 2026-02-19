
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 2;

        i4;

        (() => {
FuzzerInjectionPoint(5);
            const v8 = Math.floor(i3);
FuzzerInjectionPoint(6);
            const t1 = (1790).constructor;
FuzzerInjectionPoint(7);
            new t1(1790, v8);
FuzzerInjectionPoint(8);
            --i4;
FuzzerInjectionPoint(9);
            const v14 = new Int32Array(2, 1790, 1790);
FuzzerInjectionPoint(10);
            v14[8] = v14;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f0();
FuzzerInjectionPoint(16);
v17();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(18);
v17();