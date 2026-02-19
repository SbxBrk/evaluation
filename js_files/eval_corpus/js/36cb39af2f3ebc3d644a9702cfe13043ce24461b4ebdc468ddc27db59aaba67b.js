
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        [536870912,4];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f1();
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    Uint8Array.name[5];
FuzzerInjectionPoint(10);
    return Uint8Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);