
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    a3 ?? a3;
FuzzerInjectionPoint(5);
    const v7 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(6);
    function f8(a9, a10) {
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v7.toString = f8;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);