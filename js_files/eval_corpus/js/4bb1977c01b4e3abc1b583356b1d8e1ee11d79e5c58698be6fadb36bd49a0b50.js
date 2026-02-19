
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v6 = Array(17601);
FuzzerInjectionPoint(3);
v6[8697] = v3;
FuzzerInjectionPoint(4);
const v8 = JSON.stringify(v6);
FuzzerInjectionPoint(5);
function F10(a12, a13) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f19(a20) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F10();
FuzzerInjectionPoint(12);
function f22(a23) {
FuzzerInjectionPoint(13);
    try { BigInt64Array(f19, Uint16Array, v8); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f22();
FuzzerInjectionPoint(16);
f22();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(18);
f22();
FuzzerInjectionPoint(19);