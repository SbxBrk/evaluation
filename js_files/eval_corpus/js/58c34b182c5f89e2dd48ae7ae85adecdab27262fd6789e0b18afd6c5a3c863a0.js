
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = new WebAssembly.Memory({ initial: 7, maximum: 174, address: 'i32' });
FuzzerInjectionPoint(3);
    const t2 = -65537;
FuzzerInjectionPoint(4);
    t2.toString = v2;
FuzzerInjectionPoint(5);
    return gc();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);