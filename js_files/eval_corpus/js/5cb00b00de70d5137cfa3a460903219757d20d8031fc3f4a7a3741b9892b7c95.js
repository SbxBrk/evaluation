
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Math.acosh();
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
            let v11;
FuzzerInjectionPoint(6);
            try { v11 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(7);
            v11.slice(v11);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6("55855", Math, a1);
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(15);
    const v18 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(16);
    v18[7] = v18;
FuzzerInjectionPoint(17);
    const v19 = v18.reduceRight(f0);
FuzzerInjectionPoint(18);
    return v19 / v19;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f14(f14, f14, f14);
FuzzerInjectionPoint(21);
f14(f0, f0, f14);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(23);
f14();
FuzzerInjectionPoint(24);