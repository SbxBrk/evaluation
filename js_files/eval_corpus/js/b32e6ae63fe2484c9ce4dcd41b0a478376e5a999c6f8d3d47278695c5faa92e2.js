
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

}
FuzzerInjectionPoint(3);
with (C1) {
FuzzerInjectionPoint(4);
    try { source(); } catch (e) {}
FuzzerInjectionPoint(5);
}