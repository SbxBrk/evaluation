
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f3(a4) {
FuzzerInjectionPoint(4);
            function F5(a7) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            const v10 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(8);
            new Float32Array(F5, ...v10, 4096);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
    f2();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);