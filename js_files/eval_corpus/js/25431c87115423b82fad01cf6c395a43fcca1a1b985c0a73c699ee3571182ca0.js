
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 5;
FuzzerInjectionPoint(4);
    this.b = 5;
FuzzerInjectionPoint(5);
    this.c = 5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
class C4 extends F0 {

    static toString(a6) {
FuzzerInjectionPoint(10);
        const v7 = %WasmStruct();
FuzzerInjectionPoint(11);
        return v7;
FuzzerInjectionPoint(12);
    }

    static p(a9) {
FuzzerInjectionPoint(14);
        F0[F0] = F0;
FuzzerInjectionPoint(15);
        F0 = F0;
FuzzerInjectionPoint(16);
        return a9;
FuzzerInjectionPoint(17);
    }

    static c = F0;

    static 5;

    [F0];

}
FuzzerInjectionPoint(22);
new C4();
FuzzerInjectionPoint(23);
new C4();
FuzzerInjectionPoint(24);
new C4();
FuzzerInjectionPoint(25);
/\p{Changes_When_NFKC_Casefolded}/usi;
FuzzerInjectionPoint(26);
/(?:ab)?(?<a>.)*/mui;
FuzzerInjectionPoint(27);
/(?:a+)+/dy;
FuzzerInjectionPoint(28);
[53274,-536870912,5,-874406996,255,2147483648,3,44454,-536870912,545347712];
FuzzerInjectionPoint(29);
[1450940840,127,10,268435439,14,-4294967296,-2];
FuzzerInjectionPoint(30);
[16,1363315388,-1,-532,-475318015,257,-9223372036854775807,-1073741824,-39857,-1073741824];
FuzzerInjectionPoint(31);
const v22 = [-5.0];
FuzzerInjectionPoint(32);
const v23 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(33);
[-1000.0,-3.0,1000000000.0,-391956.48061502574,74.35342567444923,1.2989591057435152e+308,Infinity,-1000000.0,301638.9749980981];
FuzzerInjectionPoint(34);
class C25 {

    [v23];

    static {
FuzzerInjectionPoint(37);
        v23 >= this;
FuzzerInjectionPoint(38);
        v23 ?? v23;
FuzzerInjectionPoint(39);
    }

    p(a30, a31) {
FuzzerInjectionPoint(41);
        let v29 = this;
FuzzerInjectionPoint(42);
        v29 = a31;
FuzzerInjectionPoint(43);
        new Int16Array();
FuzzerInjectionPoint(44);
        new Int16Array();
FuzzerInjectionPoint(45);
        new BigInt64Array();
FuzzerInjectionPoint(46);
        v22[4] ^= v23;
FuzzerInjectionPoint(47);
        /a*?0h/usgi;
FuzzerInjectionPoint(48);
        /(nJA)/mugi;
FuzzerInjectionPoint(49);
        return /7Yv+/dviy;
FuzzerInjectionPoint(50);
    }

}
FuzzerInjectionPoint(52);
new C25();
FuzzerInjectionPoint(53);
const v46 = new C25();
FuzzerInjectionPoint(54);
v46.p();
FuzzerInjectionPoint(55);
[];
FuzzerInjectionPoint(56);
function f52() {
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f52.caller = f52;
FuzzerInjectionPoint(59);
function f53() {
FuzzerInjectionPoint(60);
    return f52;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
[];
FuzzerInjectionPoint(63);
const v55 = [];
FuzzerInjectionPoint(64);
v55[0] = v55;
FuzzerInjectionPoint(65);
[];
FuzzerInjectionPoint(66);
class C57 extends f53 {

    static 268435441 = v55;

    2588481671;

    static #a;

}
FuzzerInjectionPoint(71);
try { C57(); } catch (e) {}
FuzzerInjectionPoint(72);
function f59() {
FuzzerInjectionPoint(73);
    const v63 = {

        ...4294967297,

        ...-39898,

        ...1024,

        d: -39898,

        0: 1024,

        g: 4294967297,

        [-39898]: 1024,

        b: -39898,

        h: 4294967297,

        4: -39898,

        c: 1024,

        __proto__: -39898,

    };
FuzzerInjectionPoint(87);
    return v63;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
function f64(a65) {
FuzzerInjectionPoint(90);
    return { ...f59 };
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
f64();
FuzzerInjectionPoint(93);
try { f64.fill(); } catch (e) {}
FuzzerInjectionPoint(94);
try { this.createExternalizableTwoByteString(); } catch (e) {}