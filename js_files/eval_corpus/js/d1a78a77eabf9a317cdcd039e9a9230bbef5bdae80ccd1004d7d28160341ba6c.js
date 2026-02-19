
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = Uint8Array.call(Uint8Array, Uint8Array, -1907943809, 1000); } catch (e) {}
FuzzerInjectionPoint(4);
    const v6 = (v4 ?? 1000).name;
FuzzerInjectionPoint(5);
    try { v6.replace(-1907943809, -1907943809); } catch (e) {}
FuzzerInjectionPoint(6);
    return Uint8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);