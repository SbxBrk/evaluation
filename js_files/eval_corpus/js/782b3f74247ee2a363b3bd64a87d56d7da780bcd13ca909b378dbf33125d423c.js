
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
            let v7 = 10;
FuzzerInjectionPoint(8);
            v7--;
FuzzerInjectionPoint(9);
            return [0, C5];
FuzzerInjectionPoint(10);
        })();

        i9;

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();