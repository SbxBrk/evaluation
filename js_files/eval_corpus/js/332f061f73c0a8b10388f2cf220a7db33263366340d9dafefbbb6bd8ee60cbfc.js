
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(6);
            class C7 extends f0 {

                static #b;

                static #h = a5;

            }
FuzzerInjectionPoint(10);
            new C7();
FuzzerInjectionPoint(11);
            new C7();
FuzzerInjectionPoint(12);
            new C7();
FuzzerInjectionPoint(13);
            return [15, 0];
FuzzerInjectionPoint(14);
        })();

        i13 % i13;

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v19 = f2(f2, f0, f0);
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
f2(f0, f0, v19);