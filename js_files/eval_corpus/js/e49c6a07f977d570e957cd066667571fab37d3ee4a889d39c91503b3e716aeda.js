
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\cj\cJ\ci\cI\ck\cK/v;
FuzzerInjectionPoint(2);
const v1 = /a{0}/udgiy;
FuzzerInjectionPoint(3);
const v2 = /xyz{0,1}?/mudgy;
FuzzerInjectionPoint(4);
let v3 = false;
FuzzerInjectionPoint(5);
function F4(a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v8 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v8(v3); } catch (e) {}
FuzzerInjectionPoint(9);
    a6.b = a6;
FuzzerInjectionPoint(10);
    this.h = v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v3 >>>= v0;
FuzzerInjectionPoint(13);
new F4(v0);
FuzzerInjectionPoint(14);
new F4(v2);
FuzzerInjectionPoint(15);
Object.defineProperty(v1, "b", { configurable: true, value: -256 });
FuzzerInjectionPoint(16);