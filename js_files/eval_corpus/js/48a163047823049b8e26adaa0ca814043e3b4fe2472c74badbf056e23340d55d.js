
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
function F6(a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v10 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v10(F6); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C12 extends F6 {

    constructor(a14, a15, a16) {
FuzzerInjectionPoint(9);
        new Date();
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        for (const v22 in {}) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C12();
FuzzerInjectionPoint(16);
new C12();
FuzzerInjectionPoint(17);
new Uint8ClampedArray();
FuzzerInjectionPoint(18);
const v27 = {};
FuzzerInjectionPoint(19);
function f28(a29) {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f28(f28);
FuzzerInjectionPoint(22);
v27.d = 7;
FuzzerInjectionPoint(23);
const v32 = {};
FuzzerInjectionPoint(24);
function f33() {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v34 = {};
FuzzerInjectionPoint(27);
[11,-46062,11,8402];
FuzzerInjectionPoint(28);
v34.f = 7;