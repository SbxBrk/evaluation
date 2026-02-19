
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[6,268435441,1,-65536];
FuzzerInjectionPoint(2);
const v4 = [-2147483647,-9007199254740990,-42767,21807,-65535,-1246646097,0,-6717,14,8];
FuzzerInjectionPoint(3);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F5("callee");
FuzzerInjectionPoint(7);
new F5("boolean", v4, "boolean", "undefined");
FuzzerInjectionPoint(8);
try { WeakSet.every(); } catch (e) {}
FuzzerInjectionPoint(9);
function F17() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    Int8Array[0] = 934;
FuzzerInjectionPoint(12);
    const t11 = 934;
FuzzerInjectionPoint(13);
    t11[Symbol] = this;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f20(a21, a22) {
FuzzerInjectionPoint(16);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
function f24() {
FuzzerInjectionPoint(20);
    const v26 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(21);
    function f27(a28, a29) {
FuzzerInjectionPoint(22);
        new BigUint64Array();
FuzzerInjectionPoint(23);
        v26[a28];
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f27();
FuzzerInjectionPoint(26);
    f27("fY");
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f24();
FuzzerInjectionPoint(29);
f24();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(31);
f24();
FuzzerInjectionPoint(32);