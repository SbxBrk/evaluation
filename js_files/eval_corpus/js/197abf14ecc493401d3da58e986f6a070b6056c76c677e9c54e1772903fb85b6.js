
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1++;
FuzzerInjectionPoint(4);
        const v3 = -v1;
FuzzerInjectionPoint(5);
        const v4 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(6);
        function f5(a6, a7) {
FuzzerInjectionPoint(7);
            const v8 = { 3: v4 };
FuzzerInjectionPoint(8);
            return f5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5();
FuzzerInjectionPoint(11);
        v3 % v3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f0();
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);