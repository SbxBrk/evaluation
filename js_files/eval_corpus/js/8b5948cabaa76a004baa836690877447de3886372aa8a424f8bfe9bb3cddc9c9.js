
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = ~-12220;
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            return a5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7.toString().constructor.fromCodePoint(v6).trimEnd(-12220, f7);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new Promise(f3);
FuzzerInjectionPoint(10);
    return -12220;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1);
FuzzerInjectionPoint(13);
f1(-12220);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);