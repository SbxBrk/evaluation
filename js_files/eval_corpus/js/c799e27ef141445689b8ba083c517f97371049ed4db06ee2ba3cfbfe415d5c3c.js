
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v6 = [3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(5);
        0.24781037170306297 ^ (-65535 / v6);
FuzzerInjectionPoint(6);
        ~v6;
FuzzerInjectionPoint(7);
        return a3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0(F0, F0, F0);
FuzzerInjectionPoint(15);