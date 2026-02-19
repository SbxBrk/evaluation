
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            0 * 0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            new Int16Array(Int16Array, -1073741824n);
FuzzerInjectionPoint(8);
            return i7;
FuzzerInjectionPoint(9);
        })();

        i7--) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f1();
FuzzerInjectionPoint(15);
f1(v15);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v15);