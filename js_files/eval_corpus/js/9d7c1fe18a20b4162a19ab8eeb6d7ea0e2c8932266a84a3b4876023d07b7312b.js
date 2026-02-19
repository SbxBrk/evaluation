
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
            let v4 = 10;
FuzzerInjectionPoint(7);
            v4--;
FuzzerInjectionPoint(8);
            return [0, v4];
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            i7--;
FuzzerInjectionPoint(12);
            const v9 = i6 < i7;
FuzzerInjectionPoint(13);
            !v9;
FuzzerInjectionPoint(14);
            return v9;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
        f0[121] = f0;
FuzzerInjectionPoint(18);
        for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1.call();
FuzzerInjectionPoint(24);
const v17 = f1(f0);
FuzzerInjectionPoint(25);
v17.e = v17;
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(27);
f1(f0);