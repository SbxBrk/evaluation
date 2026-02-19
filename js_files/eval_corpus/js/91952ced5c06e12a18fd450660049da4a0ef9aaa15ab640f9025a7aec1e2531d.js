
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7,48640,-1024,-8,-30080,23844,-12,-268435456];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = a3 << a3;
FuzzerInjectionPoint(4);
    const v7 = typeof v4 === "function";
FuzzerInjectionPoint(5);
    try { v0(v7); } catch (e) {}
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v11.reduce(f1);
FuzzerInjectionPoint(10);