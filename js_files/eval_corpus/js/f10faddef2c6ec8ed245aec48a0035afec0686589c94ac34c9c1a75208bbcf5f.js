
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-622716210,257,Int32Array];
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(6);
    JSON.parse(JSON.stringify({ e: v3 }));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4();
FuzzerInjectionPoint(9);