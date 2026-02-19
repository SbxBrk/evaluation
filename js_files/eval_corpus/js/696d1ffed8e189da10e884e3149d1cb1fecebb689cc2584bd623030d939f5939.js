
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v6 = Math.acosh();
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(8);
            let v13;
FuzzerInjectionPoint(9);
            try { v13 = ("55855").repeat(v6); } catch (e) {}
FuzzerInjectionPoint(10);
            v13.slice(v13);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return F0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f8(a3, F0, "55855");
FuzzerInjectionPoint(15);
    return a4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(18);
    const v21 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2);
FuzzerInjectionPoint(19);
    v21.d = F0;
FuzzerInjectionPoint(20);
    return v21;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f16();
FuzzerInjectionPoint(23);
f16();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(25);
f16();
FuzzerInjectionPoint(26);