
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function F4(a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v8(a6, a6); } catch (e) {}
FuzzerInjectionPoint(6);
    a7[4];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new F4(-9223372036854775807, v0);
FuzzerInjectionPoint(9);
new F4(256, v11);
FuzzerInjectionPoint(10);
const v14 = new Uint32Array(16);
FuzzerInjectionPoint(11);
v14.indexOf();
FuzzerInjectionPoint(12);