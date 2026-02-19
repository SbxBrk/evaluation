
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = -v1;
FuzzerInjectionPoint(4);
        const v5 = Array(122);
FuzzerInjectionPoint(5);
        v5[34] = v2;
FuzzerInjectionPoint(6);
        const v6 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(7);
        const v7 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(8);
        const v8 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(9);
        function f9(a10, a11) {
FuzzerInjectionPoint(10);
            const v12 = { 3: v7, [v5]: v6, ...v8 };
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f9(v8);
FuzzerInjectionPoint(13);
        v2 % v2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f0();
FuzzerInjectionPoint(18);
t16();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);