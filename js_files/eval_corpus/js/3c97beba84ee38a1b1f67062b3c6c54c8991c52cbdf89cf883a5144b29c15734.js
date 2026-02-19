
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Uint8ClampedArray(275);
FuzzerInjectionPoint(3);
new Uint32Array(2);
FuzzerInjectionPoint(4);
const v9 = new BigInt64Array(2);
FuzzerInjectionPoint(5);
new WeakSet();
FuzzerInjectionPoint(6);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F12(2, 2, 275);
FuzzerInjectionPoint(10);
new F12(2, 2, 2);
FuzzerInjectionPoint(11);
new F12(2, 275, 2);
FuzzerInjectionPoint(12);
function f20() {
FuzzerInjectionPoint(13);
    const v22 = {

        next() {
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f20.g = f20;
FuzzerInjectionPoint(20);
f20();
FuzzerInjectionPoint(21);
const v24 = f20[2033882362];
FuzzerInjectionPoint(22);
function F25(a27) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C28 {

}
FuzzerInjectionPoint(27);
C28.m = v9;
FuzzerInjectionPoint(28);
const v29 = /\11/msgiy;
FuzzerInjectionPoint(29);
v29.Probe = Uint32Array;
FuzzerInjectionPoint(30);
with (v29) {
FuzzerInjectionPoint(31);
    for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(32);
        try { C28["m"](); } catch (e) {}
FuzzerInjectionPoint(33);
        continue;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(37);
    v24 == v33;
FuzzerInjectionPoint(38);
}