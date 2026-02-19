
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.acosh();
FuzzerInjectionPoint(3);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(5);
            let v13;
FuzzerInjectionPoint(6);
            try { v13 = ("55855").repeat(v6); } catch (e) {}
FuzzerInjectionPoint(7);
            v13.slice(v13);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8(a4, "55855", -47972);
FuzzerInjectionPoint(12);
    return Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(15);
    const v21 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2, -47972);
FuzzerInjectionPoint(16);
    v21.d = v21;
FuzzerInjectionPoint(17);
    return a18;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v22 = f16();
FuzzerInjectionPoint(20);
f16(v22, Array, v22);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(22);
f16();
FuzzerInjectionPoint(23);