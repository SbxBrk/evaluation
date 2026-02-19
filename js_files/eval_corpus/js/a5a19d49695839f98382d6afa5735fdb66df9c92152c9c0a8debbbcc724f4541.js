
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [105885.92429979704,-0.0,1000000.0,-276.5363658062363,0.8576985617051652,2.2250738585072014e-308];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v3 = [0.5852830803210097];
FuzzerInjectionPoint(7);
    v3["forEach"](f2, v0);
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);