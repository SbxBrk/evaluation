
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
const v2 = v1.profileEnd();
FuzzerInjectionPoint(3);
v2 ?? v2;
FuzzerInjectionPoint(4);
v1.profile();
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    a7[3] = a7;
FuzzerInjectionPoint(7);
    ("HJHZ")[1];
FuzzerInjectionPoint(8);
    try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Symbol.species = Symbol;
FuzzerInjectionPoint(11);
this[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(12);
const v14 = this.console;
FuzzerInjectionPoint(13);
v14.trace();
FuzzerInjectionPoint(14);
v14.warn(v14, this);
FuzzerInjectionPoint(15);