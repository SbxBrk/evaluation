
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1.6313549404216872,-1000000.0,-7.566809155282805,-5.0,0.49362027350979243,-1.7976931348623157e+308,-3.0,-9.043887381920632,0.9232205585851325,233.2359788549668];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        `Tjn${-2053101372}setMonth`;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
        f6();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f12();
FuzzerInjectionPoint(10);
    f12();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(12);
    f12();
FuzzerInjectionPoint(13);
    a3++;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);