
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        f3.toString();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v5 = 14;
FuzzerInjectionPoint(8);
    const v8 = f1 * 23588;
FuzzerInjectionPoint(9);
    v8 ** v8;
FuzzerInjectionPoint(10);
    ++v5;
FuzzerInjectionPoint(11);
    v5 + 1073741823;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);