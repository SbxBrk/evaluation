
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1 >> v1;
FuzzerInjectionPoint(4);
        v1 >> v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(7);
    v6[0];
FuzzerInjectionPoint(8);
    function f8() {
FuzzerInjectionPoint(9);
        return f8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f9(a10) {
FuzzerInjectionPoint(12);
        return a10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(v6, "valueOf", { get: f8, set: f9 });
FuzzerInjectionPoint(15);
    v6[0] = v6;
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);