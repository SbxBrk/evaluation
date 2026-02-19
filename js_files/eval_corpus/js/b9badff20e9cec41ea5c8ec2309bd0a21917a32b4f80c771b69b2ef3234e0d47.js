
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            0 + 0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            i5 % i5;
FuzzerInjectionPoint(8);
            new Int16Array();
FuzzerInjectionPoint(9);
            i5--;
FuzzerInjectionPoint(10);
            return i6;
FuzzerInjectionPoint(11);
        })();

        i6--) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
const v17 = f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v17);