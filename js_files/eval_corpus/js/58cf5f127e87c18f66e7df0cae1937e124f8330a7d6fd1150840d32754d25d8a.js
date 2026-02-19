
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(3);
            10 >>> 10;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v11 = (i9 % i9) / 512;
FuzzerInjectionPoint(8);
            function F12() {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v14 = new F12();
FuzzerInjectionPoint(12);
            v14[v11];
FuzzerInjectionPoint(13);
            return v11;
FuzzerInjectionPoint(14);
        })();

        ) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return a4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f1(512, 512, 512);
FuzzerInjectionPoint(20);
f1(v20, 512, v20);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();