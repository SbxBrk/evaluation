
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,-1.7976931348623157e+308,-4.265452387623549,-5.0,0.08796347268068905];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        return ({}).constructor.preventExtensions(Uint8Array);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f12(a13) {
FuzzerInjectionPoint(12);
    return f12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(f1, Symbol.species, { get: f4, set: f12 });
FuzzerInjectionPoint(15);
v0.constructor = f1;
FuzzerInjectionPoint(16);
try { v0.concat(); } catch (e) {}
FuzzerInjectionPoint(17);