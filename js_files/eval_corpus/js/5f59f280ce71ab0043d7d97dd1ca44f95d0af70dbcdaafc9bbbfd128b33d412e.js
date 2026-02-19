
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,832950.1704129654,1.3471278876025572,-0.0,5.0,-8.538819961897111e+307,-1.0];
FuzzerInjectionPoint(2);
v0[6] = v0;
FuzzerInjectionPoint(3);
let v3 = 4294967296;
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v10 = this.constructor;
FuzzerInjectionPoint(7);
    try { new v10(-28535, F4, this, v10); } catch (e) {}
FuzzerInjectionPoint(8);
    F4++;
FuzzerInjectionPoint(9);
    const v15 = ("undefined").constructor;
FuzzerInjectionPoint(10);
    "h" >>> v0;
FuzzerInjectionPoint(11);
    v15.fromCharCode(1, v3, F4, a9).localeCompare();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f19() {
FuzzerInjectionPoint(14);
    return ++v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v22 = Symbol.toPrimitive;
FuzzerInjectionPoint(17);
F4[v22] = f19;
FuzzerInjectionPoint(18);
new F4(F4, v22, Symbol, "h");
FuzzerInjectionPoint(19);