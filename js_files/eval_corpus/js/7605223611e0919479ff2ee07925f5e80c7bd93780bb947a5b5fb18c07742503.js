
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(f0); } catch (e) {}
FuzzerInjectionPoint(3);
    let v5 = 37918n;
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v11 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f7);
FuzzerInjectionPoint(9);
    const v12 = v5 / v5;
FuzzerInjectionPoint(10);
    let v13 = v12 % v12;

    v13++;

    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();