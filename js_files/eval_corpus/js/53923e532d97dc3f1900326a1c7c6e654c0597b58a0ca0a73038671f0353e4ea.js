
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
            v1.f **= v9;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6(a4, v1);
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f2(f2, f2, v1);
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
v12.a = v12;
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(v11, f2, v12);
FuzzerInjectionPoint(17);