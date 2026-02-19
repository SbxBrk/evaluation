
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = a1;

        i4 / i4, i3;

        (() => {
FuzzerInjectionPoint(5);
            let v8 = i3++;
FuzzerInjectionPoint(6);
            v8--;
FuzzerInjectionPoint(7);
        })()) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f0(f0);
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();