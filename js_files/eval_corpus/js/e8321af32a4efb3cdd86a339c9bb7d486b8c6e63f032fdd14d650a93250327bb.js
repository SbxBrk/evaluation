
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            this < v6;
FuzzerInjectionPoint(5);
            new Int8Array([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]);
FuzzerInjectionPoint(6);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1(v13, v13, v13));
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);