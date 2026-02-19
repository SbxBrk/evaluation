
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint8Array.keyFor(Uint8Array, 128); } catch (e) {}
FuzzerInjectionPoint(2);
switch (128) {

    default:
FuzzerInjectionPoint(4);
}