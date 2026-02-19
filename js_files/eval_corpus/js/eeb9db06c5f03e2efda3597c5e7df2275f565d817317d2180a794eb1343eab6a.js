
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
new Uint8Array();
FuzzerInjectionPoint(3);
let v5 = 3304;
FuzzerInjectionPoint(4);
new Int16Array();
FuzzerInjectionPoint(5);
try { Uint8Array.from(); } catch (e) {}
FuzzerInjectionPoint(6);
function f13() {
FuzzerInjectionPoint(7);
    [,v5] = v1;
FuzzerInjectionPoint(8);
    const v16 = 9007199254740992 & "h";
FuzzerInjectionPoint(9);
    Math.abs("h");
FuzzerInjectionPoint(10);
    v16 ** 536870887;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f13();
FuzzerInjectionPoint(13);
f13();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(15);
f13();
FuzzerInjectionPoint(16);