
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
        }
FuzzerInjectionPoint(6);
        f7(-11355n, v6);
FuzzerInjectionPoint(7);
        v5++;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1(f1, -11355n, f1);
FuzzerInjectionPoint(12);
const v13 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v13, -11355n, v12);
FuzzerInjectionPoint(15);