
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456,7,268435441,256,-587529270,-1318853566,6,-4294967295,512];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return [-1120568281,44190,-10651,97612563,4294967295,8,-1014108854,4];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    v0 in v0;
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f7(v0); } catch (e) {}
FuzzerInjectionPoint(11);
Symbol[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(12);
try { ("flags").substring(WeakSet, Symbol); } catch (e) {}
FuzzerInjectionPoint(13);