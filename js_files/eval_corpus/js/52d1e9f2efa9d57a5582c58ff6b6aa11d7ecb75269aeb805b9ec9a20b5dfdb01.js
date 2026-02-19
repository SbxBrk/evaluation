
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        (-4294967295).trunc();
FuzzerInjectionPoint(4);
    } catch(e6) {
FuzzerInjectionPoint(5);
        e6.name;
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            return `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f8();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return -4294967295;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);