
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        const v10 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(5);
        let v11;
FuzzerInjectionPoint(6);
        try { v11 = v10.some(); } catch (e) {}
FuzzerInjectionPoint(7);
        return v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = new F0();
FuzzerInjectionPoint(13);
const v14 = new F0(F0, F0, v13, v13);
FuzzerInjectionPoint(14);
new F0(v14, v14, v14, v14);
FuzzerInjectionPoint(15);