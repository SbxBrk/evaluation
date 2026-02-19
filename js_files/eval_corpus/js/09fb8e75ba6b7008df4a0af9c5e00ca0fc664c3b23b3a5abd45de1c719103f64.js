
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(3);
    const v4 = /(r{Qa\W)/msg;
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        v4.flags ^= 4096;
FuzzerInjectionPoint(6);
        return v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);