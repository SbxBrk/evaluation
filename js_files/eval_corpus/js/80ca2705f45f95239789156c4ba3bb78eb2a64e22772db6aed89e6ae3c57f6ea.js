
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,832950.1704129654,1.3471278876025572,-0.0,5.0,-8.538819961897111e+307,-1.0];
FuzzerInjectionPoint(2);
let v3 = 4294967296;
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v10 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v10(-28535, F4, this, v10); } catch (e) {}
FuzzerInjectionPoint(7);
    F4++;
FuzzerInjectionPoint(8);
    const v15 = ("undefined").constructor;
FuzzerInjectionPoint(9);
    "h" >>> v0;
FuzzerInjectionPoint(10);
    v15.fromCharCode(1, v3, F4, a9).localeCompare();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f19() {
FuzzerInjectionPoint(13);
    return ++v3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
F4[Symbol.toPrimitive] = f19;
FuzzerInjectionPoint(16);
new F4(-28535);
FuzzerInjectionPoint(17);