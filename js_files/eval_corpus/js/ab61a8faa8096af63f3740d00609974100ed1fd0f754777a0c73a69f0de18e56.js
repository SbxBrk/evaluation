
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            return [-1.7976931348623157e+308,NaN,0.6422422131809975,1.7976931348623157e+308];
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        i5 < i6;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f0(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12);