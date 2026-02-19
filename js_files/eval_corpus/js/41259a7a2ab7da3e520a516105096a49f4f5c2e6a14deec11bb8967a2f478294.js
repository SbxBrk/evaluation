
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = Symbol.unscopables;
FuzzerInjectionPoint(4);
    Date[v4] = F0;
FuzzerInjectionPoint(5);
    with (Date) {
FuzzerInjectionPoint(6);
        try { prototype.setFullYear(v4, F0, prototype); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);