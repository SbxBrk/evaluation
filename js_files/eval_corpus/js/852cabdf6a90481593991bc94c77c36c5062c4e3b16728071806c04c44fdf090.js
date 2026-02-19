
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v4 = a3 / a3;
FuzzerInjectionPoint(4);
        return v4 <= v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(-4294967295);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = new f0();
FuzzerInjectionPoint(9);
v7.constructor(f0, v7, v7);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);