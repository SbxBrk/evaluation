
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-648946389,-268435456,-2147483648,-5,1024,27825,-1024,22535];
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    c = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v2.toString = f3;
FuzzerInjectionPoint(11);
try { v2.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
let c = F0;
FuzzerInjectionPoint(13);