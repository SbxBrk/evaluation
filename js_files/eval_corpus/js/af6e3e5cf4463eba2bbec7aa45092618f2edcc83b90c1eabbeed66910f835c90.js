
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const t2 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];
FuzzerInjectionPoint(4);
    t2.length = a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F2("34130");
FuzzerInjectionPoint(7);
const v7 = v6.constructor;
FuzzerInjectionPoint(8);
try { new v7(-2147483648); } catch (e) {}
FuzzerInjectionPoint(9);