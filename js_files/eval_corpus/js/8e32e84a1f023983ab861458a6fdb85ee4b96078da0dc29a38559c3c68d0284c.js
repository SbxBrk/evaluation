
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = 9;
FuzzerInjectionPoint(3);
    v3 <<= 1820;
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4.length = f4;
FuzzerInjectionPoint(7);
    const v7 = new Uint32Array(3127, f4, v3);
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);