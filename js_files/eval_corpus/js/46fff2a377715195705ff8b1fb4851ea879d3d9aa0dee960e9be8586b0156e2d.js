
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\cj\cJ\ci\cI\ck\cK/v;
FuzzerInjectionPoint(2);
const v1 = /xyz{0,1}?/mudgy;
FuzzerInjectionPoint(3);
function F3(a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v7 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v7(false); } catch (e) {}
FuzzerInjectionPoint(7);
    a5.b = a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(v0);
FuzzerInjectionPoint(10);
new F3(v1);
FuzzerInjectionPoint(11);