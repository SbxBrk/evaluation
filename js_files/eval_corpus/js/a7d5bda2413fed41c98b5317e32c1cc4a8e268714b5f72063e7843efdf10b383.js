
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [53814];
FuzzerInjectionPoint(4);
const v2 = [-9007199254740991,1017708258,7,9007199254740990,5];
FuzzerInjectionPoint(5);
const v3 = [-1073741824,3,9007199254740992,30295,9];
FuzzerInjectionPoint(6);
function F4(a6, a7) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.c = this;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F4(v3);
FuzzerInjectionPoint(11);
new F4(v1, v2);
FuzzerInjectionPoint(12);
/7(?:ab|cde)/vsgi;
FuzzerInjectionPoint(13);
function f12() {
FuzzerInjectionPoint(14);
    const v13 = [];
FuzzerInjectionPoint(15);
    function f16(a17, a18) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v24 = f20();
FuzzerInjectionPoint(20);
    let v25 = f20(f16, -19990);
FuzzerInjectionPoint(21);
    const v38 = {

        ["-2057276655"](a29) {
FuzzerInjectionPoint(23);
            ({"b":v25,"c":a29,} = this);
FuzzerInjectionPoint(24);
            f20(-19990, 268435456, v24);
FuzzerInjectionPoint(25);
            super.c = v13;
FuzzerInjectionPoint(26);
            const v36 = "bigint" - "bigint";
FuzzerInjectionPoint(27);
            v36 - v36;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    new Int8Array();
FuzzerInjectionPoint(31);
    try { f16(-19990, WeakMap, ...v13); } catch (e) {}
FuzzerInjectionPoint(32);
    for (let v42 = 0; v42 < 5; v42++) {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f12();
FuzzerInjectionPoint(36);
f12();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(38);
f12();