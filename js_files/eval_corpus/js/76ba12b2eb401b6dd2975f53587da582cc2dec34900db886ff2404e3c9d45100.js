
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -13;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(6);
            function f6() {
FuzzerInjectionPoint(7);
                return f6;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            i7--;
FuzzerInjectionPoint(13);
            i8--;
FuzzerInjectionPoint(14);
            i7 >>= -13;
FuzzerInjectionPoint(15);
            return i8;
FuzzerInjectionPoint(16);
        })();

        ) {
FuzzerInjectionPoint(18);
        f1[121] = f1;
FuzzerInjectionPoint(19);
        for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return f1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f2.call(-13, f1);
FuzzerInjectionPoint(25);
const v17 = f2();
FuzzerInjectionPoint(26);
v17.e = v17;
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
f2();