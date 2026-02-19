
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
v1[2147483648] = v1;
FuzzerInjectionPoint(5);
let v4 = "undefined";
FuzzerInjectionPoint(6);
let v8 = new WeakSet();
FuzzerInjectionPoint(7);
({"a":v4,"f":v8,...v1} = C2);
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
("YGm").substr();
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
const v18 = {};
FuzzerInjectionPoint(13);
function F21(a23, a24, a25) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (const v27 in {}) {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v29 = new BigUint64Array();
FuzzerInjectionPoint(19);
try { v29.sort(v29); } catch (e) {}
FuzzerInjectionPoint(20);
new BigInt64Array();
FuzzerInjectionPoint(21);
function f35(a36, a37, a38) {
FuzzerInjectionPoint(22);
}