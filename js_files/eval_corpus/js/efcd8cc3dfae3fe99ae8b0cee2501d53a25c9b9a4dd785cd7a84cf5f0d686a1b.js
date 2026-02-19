
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v7 = Math.acosh();
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(8);
            let v14;
FuzzerInjectionPoint(9);
            try { v14 = ("55855").repeat(v7); } catch (e) {}
FuzzerInjectionPoint(10);
            v14.slice(v14);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f9();
FuzzerInjectionPoint(15);
    return Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(18);
    try { a18(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v23 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f3);
FuzzerInjectionPoint(20);
    v23.isArray();
FuzzerInjectionPoint(21);
    v23.d = F0;
FuzzerInjectionPoint(22);
    v23.d = v23;
FuzzerInjectionPoint(23);
    return a18;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f17(f17);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(27);
f17(F0, f17, f3);
FuzzerInjectionPoint(28);