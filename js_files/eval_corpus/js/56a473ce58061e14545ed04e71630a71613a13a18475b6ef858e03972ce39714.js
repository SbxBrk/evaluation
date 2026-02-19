
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(6);
            2147483649 >>> 2147483649;
FuzzerInjectionPoint(7);
            return [2147483649, 10];
FuzzerInjectionPoint(8);
        })();

        i7--, i7;

        ) {
FuzzerInjectionPoint(11);
        f0[121] = f0;
FuzzerInjectionPoint(12);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1.call(f0, f1);
FuzzerInjectionPoint(18);
const v15 = f1();
FuzzerInjectionPoint(19);
v15.e = v15;
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(f0);