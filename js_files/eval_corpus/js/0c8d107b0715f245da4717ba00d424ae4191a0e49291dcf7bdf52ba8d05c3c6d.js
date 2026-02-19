
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1410);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let i5 = 0, i6 = v2;

        (() => {
FuzzerInjectionPoint(5);
            i6[1242] = i6;
FuzzerInjectionPoint(6);
            return i5;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();