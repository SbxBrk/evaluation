
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakMap();
FuzzerInjectionPoint(2);
v2.length = -2147483648n;
FuzzerInjectionPoint(3);
const v3 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
try { C5.keyFor(); } catch (e) {}
FuzzerInjectionPoint(7);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    function f14() {
FuzzerInjectionPoint(10);
        return f14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    [f14];
FuzzerInjectionPoint(13);
    new Uint32Array();
FuzzerInjectionPoint(14);
    -163530867 - v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f12();
FuzzerInjectionPoint(17);
f12();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f12);

f12();