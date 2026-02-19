
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const v6 = v5--;
FuzzerInjectionPoint(4);
        function* f7(a8, a9) {
FuzzerInjectionPoint(5);
            return a9;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7(-11355n, v6);
FuzzerInjectionPoint(8);
        v5++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f1(f1, f1, -11355n);
FuzzerInjectionPoint(15);
const v14 = f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v14, v14, v13);
FuzzerInjectionPoint(18);