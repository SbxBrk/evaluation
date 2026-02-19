
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-489404.86269047525,-2.2250738585072014e-308,-956.4299733734982,-4.0,Infinity,-522323.2486416203,1.7976931348623157e+308,1000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
            const v5 = v0 >>> 0;
FuzzerInjectionPoint(5);
            return [v5, v5];
FuzzerInjectionPoint(6);
        })();

        i6 < i7;

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();