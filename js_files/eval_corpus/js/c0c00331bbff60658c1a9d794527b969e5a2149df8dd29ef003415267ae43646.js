
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [53596,127,-37369,0];
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v3 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v3(); } catch (e) {}
FuzzerInjectionPoint(6);
    JSON.parse(JSON.stringify({ message: v0 }));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1();
FuzzerInjectionPoint(9);