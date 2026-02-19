
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            const v11 = {};
FuzzerInjectionPoint(6);
            JSON.stringify(v3);
FuzzerInjectionPoint(7);
            Int32Array > -1024n;
FuzzerInjectionPoint(8);
            return `bigint${v11}-2${v11}x4Mx`;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7(f4, f7());
FuzzerInjectionPoint(11);
        return a6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f4(f4, f4);
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v21 = f0(f0, f0);
FuzzerInjectionPoint(17);
const v22 = f0(v21, f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v22, v21);
FuzzerInjectionPoint(20);