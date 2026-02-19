
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [54984];
FuzzerInjectionPoint(3);
    const v2 = v1.flat();
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        function f8(a9) {
FuzzerInjectionPoint(6);
            return a6;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        this.onmessage = f8;
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3.call(v2);
FuzzerInjectionPoint(12);
    return v1;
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