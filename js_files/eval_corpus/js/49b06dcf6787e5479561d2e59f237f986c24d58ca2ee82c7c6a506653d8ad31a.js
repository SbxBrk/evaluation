
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-351591.6892507218,-1.2409469098118304,0.7585661729171088,-1.6366062397646918e+308,0.753159120035782,0.8915258653760982,4.0,4.977288032616032,-0.0];
FuzzerInjectionPoint(2);
v0[65537] = v0;
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    function f5(a6, a7) {
FuzzerInjectionPoint(8);
        return ({}).constructor.preventExtensions(Uint8Array);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f12(a13) {
FuzzerInjectionPoint(13);
    return a13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f1, Symbol.species, { get: f4, set: f12 });
FuzzerInjectionPoint(16);
v0.constructor = f1;
FuzzerInjectionPoint(17);
try { v0.concat(); } catch (e) {}
FuzzerInjectionPoint(18);