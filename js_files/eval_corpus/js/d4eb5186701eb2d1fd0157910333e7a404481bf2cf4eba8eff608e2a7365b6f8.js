
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Int32Array(1024);
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        const v6 = [536870912,4];
FuzzerInjectionPoint(5);
        v3[8] &= v6[3];
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    Array[0];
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