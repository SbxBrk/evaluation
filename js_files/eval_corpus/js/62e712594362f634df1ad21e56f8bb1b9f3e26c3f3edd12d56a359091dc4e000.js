
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
    v3[0] = v3;
FuzzerInjectionPoint(4);
    v3[0] = v3;
FuzzerInjectionPoint(5);
    const v4 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f6.caller = f6;
FuzzerInjectionPoint(10);
        v4 ?? v4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);