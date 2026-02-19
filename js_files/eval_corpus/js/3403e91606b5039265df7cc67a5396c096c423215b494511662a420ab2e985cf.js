
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static set f(a5) {
FuzzerInjectionPoint(3);
        const v10 = new SharedArrayBuffer(3908, { __proto__: 65537, f: a5, h: -790146382, maxByteLength: 65537 });
FuzzerInjectionPoint(4);
        new Int32Array(v10);
FuzzerInjectionPoint(5);
    }

    [-2];

    static h = 1073741824;

    static e;

    1 = -790146382;

}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
const v14 = new C3();
FuzzerInjectionPoint(13);
v14[1] = v14;
FuzzerInjectionPoint(14);
const v15 = new C3();
FuzzerInjectionPoint(15);
v15[1];
FuzzerInjectionPoint(16);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(17);
    a20 ?? a20;
FuzzerInjectionPoint(18);
    a21 ?? a21;
FuzzerInjectionPoint(19);
    const v27 = new Array();
FuzzerInjectionPoint(20);
    v27[103] = -0.0;
FuzzerInjectionPoint(21);
    return f19;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v29 = f19();
FuzzerInjectionPoint(24);
f19(f19, f19(), v29);
FuzzerInjectionPoint(25);
function f33(a34, a35, a36, a37) {
FuzzerInjectionPoint(26);
    a34 >>> a34;
FuzzerInjectionPoint(27);
    const v57 = {

        536870889: -16n,

        e: a34,

        f: a34,

        g: -16n,

        1: a34,

        [0n](a40, a41, a42) {
FuzzerInjectionPoint(34);
            new BigUint64Array(5);
FuzzerInjectionPoint(35);
            const v46 = [-1000.0,-8.327425726856548,0.05950621755061347,4.0,1.1886946361220616,-4.018678715514437,0.2581769296024925,4.0];
FuzzerInjectionPoint(36);
            const v47 = v46.lastIndexOf(v46, v46);
FuzzerInjectionPoint(37);
            const v50 = new Uint16Array(1885);
FuzzerInjectionPoint(38);
            v50.lastIndexOf(v47);
FuzzerInjectionPoint(39);
            a34 instanceof a36;
FuzzerInjectionPoint(40);
            -16n + a40;
FuzzerInjectionPoint(41);
            this[7060] = a36;
FuzzerInjectionPoint(42);
            a34 -= -790146382;
FuzzerInjectionPoint(43);
            return a37;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return v57;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v58 = f33(7060, -16n, 0n, 7060);
FuzzerInjectionPoint(49);
v58.f = v58;
FuzzerInjectionPoint(50);
f33(1073741824, -16n, -16n, 7060)[1];
FuzzerInjectionPoint(51);
f33(7060, -16n, C3, 7060);
FuzzerInjectionPoint(52);
function f62() {
FuzzerInjectionPoint(53);
    return v58;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f62.length = f62;
FuzzerInjectionPoint(56);
function f63(a64) {
FuzzerInjectionPoint(57);
    a64 ?? a64;
FuzzerInjectionPoint(58);
    function f66(a67) {
FuzzerInjectionPoint(59);
        a67.h = a67;
FuzzerInjectionPoint(60);
        return f63;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    try { f66.bind(f66); } catch (e) {}
FuzzerInjectionPoint(63);
    f66(f63);
FuzzerInjectionPoint(64);
    %OptimizeFunctionOnNextCall(f66);
FuzzerInjectionPoint(65);
    return a64;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
const v70 = f63();
FuzzerInjectionPoint(68);
v70 ?? v70;
FuzzerInjectionPoint(69);
const v72 = f63(v70);
FuzzerInjectionPoint(70);
f63(f63);
FuzzerInjectionPoint(71);
try {
FuzzerInjectionPoint(72);
    const t71 = {};
FuzzerInjectionPoint(73);
    t71.c = 0n;
FuzzerInjectionPoint(74);
    const v76 = {};
FuzzerInjectionPoint(75);
    v76.b = v76;
FuzzerInjectionPoint(76);
    v76.c = 0n;
FuzzerInjectionPoint(77);
    v76.b = v72;
FuzzerInjectionPoint(78);
    const v77 = {};
FuzzerInjectionPoint(79);
    v77.c = 0n;
FuzzerInjectionPoint(80);
    v77.b = v72;
FuzzerInjectionPoint(81);
    v77.e = f63;
FuzzerInjectionPoint(82);
    const v78 = {};
FuzzerInjectionPoint(83);
    function f80(a81, a82) {
FuzzerInjectionPoint(84);
        for (let [i86, i87] = (() => {
FuzzerInjectionPoint(85);
                0 & 0;
FuzzerInjectionPoint(86);
                return [0, 10];
FuzzerInjectionPoint(87);
            })();

            i86;

            ) {
FuzzerInjectionPoint(90);
        }
FuzzerInjectionPoint(91);
        return 0;
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    try { f80(v58, 7060); } catch (e) {}
FuzzerInjectionPoint(94);
    v78.c = 0n;
FuzzerInjectionPoint(95);
    v78.b = v72;
FuzzerInjectionPoint(96);
    v78.h = v14;
FuzzerInjectionPoint(97);
} finally {
FuzzerInjectionPoint(98);
    new f63(f62);
FuzzerInjectionPoint(99);
}
FuzzerInjectionPoint(100);
new Uint8Array(268435439);