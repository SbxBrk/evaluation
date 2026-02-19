
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    4294967297 / "function";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { f2.small(); } catch (e) {}
FuzzerInjectionPoint(5);
class C10 {

}
FuzzerInjectionPoint(7);
new C10();
FuzzerInjectionPoint(8);
let v14 = undefined;
FuzzerInjectionPoint(9);
let v16 = undefined;
FuzzerInjectionPoint(10);
for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(11);
    const v20 = new Uint32Array(3127);
FuzzerInjectionPoint(12);
    function f22() {
FuzzerInjectionPoint(13);
        return v20;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v23 = undefined;
FuzzerInjectionPoint(16);
    [v23,f22,...BigInt64Array] = f22();
FuzzerInjectionPoint(17);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(18);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
        delete BigInt64Array[9];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    new F25();
FuzzerInjectionPoint(22);
    const v32 = v14--;
FuzzerInjectionPoint(23);
    ([]).slice(C10, v32);
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
/\1\2(a(?:\1(b\1\2))\2)\1/msiy;
FuzzerInjectionPoint(26);
v16 = -869939044;