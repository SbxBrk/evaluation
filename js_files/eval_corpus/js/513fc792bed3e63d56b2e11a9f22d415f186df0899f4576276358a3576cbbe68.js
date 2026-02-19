
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-65535,268435441,40478,48118,64];
FuzzerInjectionPoint(2);
new Date();
FuzzerInjectionPoint(3);
new Float32Array(16);
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        ({})[1];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8();
FuzzerInjectionPoint(9);
    f8();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);