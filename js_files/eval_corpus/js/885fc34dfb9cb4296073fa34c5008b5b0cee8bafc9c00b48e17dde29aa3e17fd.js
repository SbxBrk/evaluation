
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = { [WeakSet]: a4 };
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = new Uint8Array(255);
FuzzerInjectionPoint(6);
    v8[71] = v8;
FuzzerInjectionPoint(7);
    v8.find(f2);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);