
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/abc|defxyz{1,}?Cxyz{0,1}\x01/udg;
FuzzerInjectionPoint(2);
/foo[z]*/mdvgi;
FuzzerInjectionPoint(3);
/a\8[a*b|c?]/ds;
FuzzerInjectionPoint(4);
function F4() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F9(a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F9();
FuzzerInjectionPoint(11);
new F9();
FuzzerInjectionPoint(12);
new F9();
FuzzerInjectionPoint(13);
const v17 = new Uint16Array();
FuzzerInjectionPoint(14);
function f18() {
FuzzerInjectionPoint(15);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
        return arguments;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v24 = f19();
FuzzerInjectionPoint(19);
    v24.e = v24;
FuzzerInjectionPoint(20);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(21);
        -Math.pow(Uint8Array, v17);
FuzzerInjectionPoint(22);
        let v31 = v26 & 9007199254740990;
FuzzerInjectionPoint(23);
        v31++;
FuzzerInjectionPoint(24);
        Math.abs();
FuzzerInjectionPoint(25);
        class C36 {

        }
FuzzerInjectionPoint(27);
        new C36();
FuzzerInjectionPoint(28);
        const v38 = new BigUint64Array(v24);
FuzzerInjectionPoint(29);
        v38[200];
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v40 = {};
FuzzerInjectionPoint(32);
    return v24;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f18();
FuzzerInjectionPoint(35);
f18();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(37);
Date.UTC(143, 143, Set);
FuzzerInjectionPoint(38);
this.DisposableStack;
FuzzerInjectionPoint(39);
f18();