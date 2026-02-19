
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = Infinity;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
with (Date) {
FuzzerInjectionPoint(4);
    try { prototype.setFullYear(); } catch (e) {}
FuzzerInjectionPoint(5);
    Math.sin(v0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);