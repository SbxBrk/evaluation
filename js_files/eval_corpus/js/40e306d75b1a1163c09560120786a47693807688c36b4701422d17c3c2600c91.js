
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
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(7);
            let v8 = i7--;
FuzzerInjectionPoint(8);
            v8 = a3;
FuzzerInjectionPoint(9);
            i6 >>= -13;
FuzzerInjectionPoint(10);
            return i7;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
        f1[121] = f1;
FuzzerInjectionPoint(14);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2.call();
FuzzerInjectionPoint(20);
const v15 = f2();
FuzzerInjectionPoint(21);
v15.e = v15;
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
f2();