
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
[1024,0,65535,1545291476];
FuzzerInjectionPoint(6);
function F11(a13, a14) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f20(a21) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F11();
FuzzerInjectionPoint(13);
function f23(a24) {
FuzzerInjectionPoint(14);
    try { BigInt64Array(f20, Uint16Array, v8); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f23();
FuzzerInjectionPoint(17);
f23();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(19);
f23();
FuzzerInjectionPoint(20);