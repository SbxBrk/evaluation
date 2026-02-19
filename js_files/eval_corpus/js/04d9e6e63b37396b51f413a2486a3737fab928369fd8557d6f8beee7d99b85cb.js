
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v3 = new f1();
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        function f5(a6) {
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(v3, "constructor", { configurable: true, enumerable: true, get: f4 });
FuzzerInjectionPoint(12);
    v3.constructor();
FuzzerInjectionPoint(13);
    return f0;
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