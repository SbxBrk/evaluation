
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -65537;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends f3 {

    [48762];

    p(a6, a7) {
FuzzerInjectionPoint(7);
        const v8 = %WasmArray();
FuzzerInjectionPoint(8);
        var d = a7;
FuzzerInjectionPoint(9);
        return v8;
FuzzerInjectionPoint(10);
    }

    [-65537] = 48762;

    static f;

}
FuzzerInjectionPoint(14);
new C4();
FuzzerInjectionPoint(15);
const v11 = new C4();
FuzzerInjectionPoint(16);
new Float64Array(87);
FuzzerInjectionPoint(17);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C22 {

    static n(a24, a25, a26, a27) {
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
function f29(a30, a31) {
FuzzerInjectionPoint(24);
    a30--;
FuzzerInjectionPoint(25);
    if (a31--) {
FuzzerInjectionPoint(26);
        v11.__proto__ = 110;
FuzzerInjectionPoint(27);
    } else {
FuzzerInjectionPoint(28);
        C22 = Float32Array;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    a31 | a31;
FuzzerInjectionPoint(31);
    a31 + a31;
FuzzerInjectionPoint(32);
    a31 >>> a31;
FuzzerInjectionPoint(33);
    const v37 = {

        [a30]: a30,

        d: WeakSet,

        [WeakSet]: a31,

        h: a30,

        [a31]: WeakSet,

        b: C22,

    };
FuzzerInjectionPoint(41);
    v37[0] = v37;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
[-1.0,-544410.973093026,2.0,5.0,0.13458737066980075,0.04710499576515226,2.2250738585072014e-308,3.0];
FuzzerInjectionPoint(44);
f3();
FuzzerInjectionPoint(45);
try { f29(f18); } catch (e) {}
FuzzerInjectionPoint(46);
const v43 = new Uint8Array(255);
FuzzerInjectionPoint(47);
v43.find(f29);