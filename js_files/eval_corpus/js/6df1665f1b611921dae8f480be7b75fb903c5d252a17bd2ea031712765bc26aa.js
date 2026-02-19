
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F3(15);
FuzzerInjectionPoint(6);
const v7 = new F3(15);
FuzzerInjectionPoint(7);
const v8 = v7.constructor;
FuzzerInjectionPoint(8);
new v8(15);
FuzzerInjectionPoint(9);
const v10 = new F3(15);
FuzzerInjectionPoint(10);
v10.b = v10;
FuzzerInjectionPoint(11);
new F3(1598061409);
FuzzerInjectionPoint(12);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    const v17 = a14.constructor;
FuzzerInjectionPoint(15);
    new v17(a15, v8, this, F3, v7);
FuzzerInjectionPoint(16);
    new v17();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F12(v7);
FuzzerInjectionPoint(19);
new F12(v10);
FuzzerInjectionPoint(20);