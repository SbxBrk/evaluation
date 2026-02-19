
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
            for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            i6--;
FuzzerInjectionPoint(12);
            i7--;
FuzzerInjectionPoint(13);
            const t2 = {};
FuzzerInjectionPoint(14);
            t2.toString = f0;
FuzzerInjectionPoint(15);
            return i7;
FuzzerInjectionPoint(16);
        })();

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1.call();
FuzzerInjectionPoint(22);
const v16 = f1(f1);
FuzzerInjectionPoint(23);
v16.e = v16;
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();