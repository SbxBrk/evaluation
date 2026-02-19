
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvsi;
FuzzerInjectionPoint(3);
    /((?<=)7)/dvsy;
FuzzerInjectionPoint(4);
    /b[\cA](\2)(\1)(ab)/dsiy;
FuzzerInjectionPoint(5);
    /Jabc|def/mdsgy;
FuzzerInjectionPoint(6);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(7);
    return f0;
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