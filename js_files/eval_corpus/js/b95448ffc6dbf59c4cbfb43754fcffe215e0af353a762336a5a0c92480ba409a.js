
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
    let v4 = v3[0];
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v3, "valueOf", { get: f6, set: f7 });
FuzzerInjectionPoint(10);
    v3[0] = v4;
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