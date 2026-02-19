
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = [105885.92429979704,-0.0,1000000.0,-276.5363658062363,0.8576985617051652,2.2250738585072014e-308];
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        function f5() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return ([0.5852830803210097])["forEach"](f5, v3);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = new F0(F0);
FuzzerInjectionPoint(14);
new F0(v10);
FuzzerInjectionPoint(15);