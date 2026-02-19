
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v3(); } catch (e) {}
FuzzerInjectionPoint(5);
    JSON.parse(JSON.stringify({ type: "values", maxByteLength: -9007199254740991 }));
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);