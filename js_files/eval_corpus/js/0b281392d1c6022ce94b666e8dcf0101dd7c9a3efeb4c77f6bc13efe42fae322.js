
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
new C3();
FuzzerInjectionPoint(4);
class C5 extends C3 {

    constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        for (let v11 = 0; v11 < 32; v11++) {
FuzzerInjectionPoint(8);
            "p" + v11;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v14 = new C5(1024, C5, C3, -7649650);
FuzzerInjectionPoint(13);
const v15 = new C5(-7649650, C5, v14, C3);
FuzzerInjectionPoint(14);
new C5(-7649650, C3, v15, v15);
FuzzerInjectionPoint(15);
function f24() {
FuzzerInjectionPoint(16);
    return -936.3484084901193;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function F25(a27) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    ~a27;
FuzzerInjectionPoint(21);
    const v30 = { type: "function" };
FuzzerInjectionPoint(22);
    this.g = a27;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v32 = new F25(-791353.7421269716);
FuzzerInjectionPoint(25);
class C33 {

}
FuzzerInjectionPoint(27);
v32.g = v32;
FuzzerInjectionPoint(28);
new F25();
FuzzerInjectionPoint(29);
const v35 = new F25();
FuzzerInjectionPoint(30);
v32 >>> v32;
FuzzerInjectionPoint(31);
-1790455888 + -1790455888;
FuzzerInjectionPoint(32);
49302 != 49302;
FuzzerInjectionPoint(33);
Math.max();
FuzzerInjectionPoint(34);
Math.log1p(-1790455888);
FuzzerInjectionPoint(35);
const v44 = Math.sign();
FuzzerInjectionPoint(36);
3863 & 3863;
FuzzerInjectionPoint(37);
try { Uint8Array(v44, v44, v35); } catch (e) {}
FuzzerInjectionPoint(38);
new Uint8Array();
FuzzerInjectionPoint(39);
new BigInt64Array();
FuzzerInjectionPoint(40);
class C56 {

    valueOf(a58, a59) {
FuzzerInjectionPoint(42);
        const v60 = 151856190n >> 151856190n;
FuzzerInjectionPoint(43);
        try { new v60(v60); } catch (e) {}
FuzzerInjectionPoint(44);
    }

    static p(a64, a65) {
FuzzerInjectionPoint(46);
        let v63 = this;
FuzzerInjectionPoint(47);
        v63 = a65;
FuzzerInjectionPoint(48);
        return a64;
FuzzerInjectionPoint(49);
    }

}
FuzzerInjectionPoint(51);
C56.length;
FuzzerInjectionPoint(52);
const v67 = C56.bind();
FuzzerInjectionPoint(53);
try { v67(); } catch (e) {}
FuzzerInjectionPoint(54);
const v69 = new C56();
FuzzerInjectionPoint(55);
const v70 = new C56();
FuzzerInjectionPoint(56);
const v71 = v70.h;
FuzzerInjectionPoint(57);
v71 ?? v71;
FuzzerInjectionPoint(58);
const v73 = {};
FuzzerInjectionPoint(59);
try { Proxy.revocable(151856190n); } catch (e) {}
FuzzerInjectionPoint(60);
new Proxy(v69, v73);
FuzzerInjectionPoint(61);
const v77 = new C56();
FuzzerInjectionPoint(62);
const v78 = v77.toLocaleString;
FuzzerInjectionPoint(63);
const v80 = v78?.apply?.constructor;
FuzzerInjectionPoint(64);
try { v80(); } catch (e) {}
FuzzerInjectionPoint(65);
try { v78(); } catch (e) {}
FuzzerInjectionPoint(66);
function f83(a84, a85, a86) {
FuzzerInjectionPoint(67);
    const v87 = a85?.constructor;
FuzzerInjectionPoint(68);
    new v87();
FuzzerInjectionPoint(69);
    a86 / a86;
FuzzerInjectionPoint(70);
    return { 1000: v87, [a85]: a86, a: 12n };
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
let v91;
FuzzerInjectionPoint(73);
try { v91 = f83(12n, 12n, 12n); } catch (e) {}
FuzzerInjectionPoint(74);
v91 ?? v91;
FuzzerInjectionPoint(75);
class C93 {

    static m(a95, a96) {
FuzzerInjectionPoint(77);
    }

}
FuzzerInjectionPoint(79);
f83(v70, v70, 12n);
FuzzerInjectionPoint(80);
f83(-45021n, v70, 12n);
FuzzerInjectionPoint(81);
for (let v99 = 0; v99 < 5; v99++) {
FuzzerInjectionPoint(82);
    function f100() {
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(85);
        const v102 = { isExtensible: f100, preventExtensions: f100 };
FuzzerInjectionPoint(86);
        try { v102.setPrototypeOf(v102, v102, f83); } catch (e) {}
FuzzerInjectionPoint(87);
        9 < 9;
FuzzerInjectionPoint(88);
    }
FuzzerInjectionPoint(89);
}