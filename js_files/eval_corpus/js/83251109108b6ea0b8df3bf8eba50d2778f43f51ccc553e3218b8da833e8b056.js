
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        const v3 = BigInt(v2);
FuzzerInjectionPoint(4);
        v3 ^ v3;
FuzzerInjectionPoint(5);
        function f5(a6) {
FuzzerInjectionPoint(6);
            return BigInt;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        new f5(f0);
FuzzerInjectionPoint(9);
        v2++;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
v10();
FuzzerInjectionPoint(17);