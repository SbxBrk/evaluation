
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 15;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(5);
            0 >>> 0;
FuzzerInjectionPoint(6);
            return [v5, -55999];
FuzzerInjectionPoint(7);
        })();

        i10 % -55999;

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return -55999;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();