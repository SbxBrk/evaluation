
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v2(F0, v2, v2, this, this); } catch (e) {}
FuzzerInjectionPoint(5);
    JSON.parse(JSON.stringify({ type: "values" }));
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);