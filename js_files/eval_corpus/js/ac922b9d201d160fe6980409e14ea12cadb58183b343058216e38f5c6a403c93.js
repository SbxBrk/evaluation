
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = /Y(a)\1/viy;
FuzzerInjectionPoint(3);
    /(?:a+)+/ugy;
FuzzerInjectionPoint(4);
    /D(?:ab)|cde(a\1)rxyz{1,}BdX87*/mviy;
FuzzerInjectionPoint(5);
    /la{12z}a\q*/mgiy;
FuzzerInjectionPoint(6);
    /a|bg/mdvsgi;
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);