
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
            }
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v10 = (i8 % i8) / 512;
FuzzerInjectionPoint(9);
            function F11() {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v13 = new F11();
FuzzerInjectionPoint(13);
            v13[v10];
FuzzerInjectionPoint(14);
            return v10;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return a3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v19 = f1();
FuzzerInjectionPoint(21);
const v20 = f1();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1(v19, v20, v19);