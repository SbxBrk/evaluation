
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
        return v6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
        return a12;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    [f9,f8,...BigInt64Array] = f8();
FuzzerInjectionPoint(10);
    class C15 {

    }
FuzzerInjectionPoint(12);
    try { C15.apply(); } catch (e) {}
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0(f0, f0, f0), f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();