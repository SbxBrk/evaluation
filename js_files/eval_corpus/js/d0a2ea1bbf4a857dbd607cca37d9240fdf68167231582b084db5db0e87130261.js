
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F2();
FuzzerInjectionPoint(7);
    new F2();
FuzzerInjectionPoint(8);
    new F2();
FuzzerInjectionPoint(9);
    /[\cz]/mudsgy;
FuzzerInjectionPoint(10);
    /\xed\xb0\x801Ha\n?/mdvsiy;
FuzzerInjectionPoint(11);
    /7(?<a>.)\k<a>L(?: foo )?/musiy;
FuzzerInjectionPoint(12);
    new Uint8Array(16);
FuzzerInjectionPoint(13);
    new Int32Array(95);
FuzzerInjectionPoint(14);
    const v17 = [-5.076625675905135,-4.2693864251855666e+307,-4.0,1.2082040232537916e+308,2.0,-3.0,-2.220446049250313e-16];
FuzzerInjectionPoint(15);
    [-101929.16008780431,-2.220446049250313e-16,0.3922064203833532,-940589.2954094579];
FuzzerInjectionPoint(16);
    [-1000000000.0];
FuzzerInjectionPoint(17);
    try { ("throw").replaceAll(2.220446049250313e-16, 2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(18);
    try { ("boolean").localeCompare(v17); } catch (e) {}
FuzzerInjectionPoint(19);
    BigUint64Array.name = BigUint64Array;
FuzzerInjectionPoint(20);
    new BigUint64Array(2355);
FuzzerInjectionPoint(21);
    new Float32Array(4082);
FuzzerInjectionPoint(22);
    try { Uint8Array.from(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(23);
    new Uint8Array(199);
FuzzerInjectionPoint(24);
    const t23 = "b";
FuzzerInjectionPoint(25);
    t23[0] = "b";
FuzzerInjectionPoint(26);
    class C36 {

        #e;

        static #c;

        get c() {
FuzzerInjectionPoint(30);
            Uint16Array();
FuzzerInjectionPoint(31);
            Uint32Array();
FuzzerInjectionPoint(32);
            BigUint64Array();
FuzzerInjectionPoint(33);
        }

    }
FuzzerInjectionPoint(35);
    C36.prototype;
FuzzerInjectionPoint(36);
    const v44 = new C36();
FuzzerInjectionPoint(37);
    const v45 = v44?.constructor;
FuzzerInjectionPoint(38);
    try { v45(); } catch (e) {}
FuzzerInjectionPoint(39);
    let v47 = new C36();
FuzzerInjectionPoint(40);
    const v48 = new C36();
FuzzerInjectionPoint(41);
    class C49 extends C36 {

        static #valueOf(a51, a52) {
FuzzerInjectionPoint(43);
            super[v47 = C36] = v48;
FuzzerInjectionPoint(44);
        }

        [v44] = v44;

        static ["d"];

        ["a"] = "a";

        static 16;

        static #d;

        [v47];

    }
FuzzerInjectionPoint(52);
    try { C49(); } catch (e) {}
FuzzerInjectionPoint(53);
    const v54 = new C49();
FuzzerInjectionPoint(54);
    const v55 = new C49();
FuzzerInjectionPoint(55);
    v55.a = v55;
FuzzerInjectionPoint(56);
    new C49();
FuzzerInjectionPoint(57);
    function f57(a58, a59) {
FuzzerInjectionPoint(58);
        const v66 = {

            ["a"](a61, a62, a63, a64) {
FuzzerInjectionPoint(60);
                super[v54];
FuzzerInjectionPoint(61);
            },

        };
FuzzerInjectionPoint(63);
        return v66;
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    const v67 = f57?.constructor;
FuzzerInjectionPoint(66);
    try { v67(C36); } catch (e) {}
FuzzerInjectionPoint(67);
    const v69 = f57(C49);
FuzzerInjectionPoint(68);
    const v70 = f57(C49, "b");
FuzzerInjectionPoint(69);
    v70 ?? v70;
FuzzerInjectionPoint(70);
    const v72 = f57("a", "b");
FuzzerInjectionPoint(71);
    v72 ?? v72;
FuzzerInjectionPoint(72);
    let v74;
FuzzerInjectionPoint(73);
    try { v74 = v72.expm1(v72, v47, v69, "a", "b"); } catch (e) {}
FuzzerInjectionPoint(74);
    v74 ?? v74;
FuzzerInjectionPoint(75);
    function F76() {
FuzzerInjectionPoint(76);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    const v78 = new F76();
FuzzerInjectionPoint(79);
    v78.d = v78;
FuzzerInjectionPoint(80);
    10000 >>> 10000;
FuzzerInjectionPoint(81);
    -4294967296 - -4294967296;
FuzzerInjectionPoint(82);
    378138425 * 378138425;
FuzzerInjectionPoint(83);
    const v85 = [-4294967296];
FuzzerInjectionPoint(84);
    try { v85.map(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(85);
    [];
FuzzerInjectionPoint(86);
    let v88 = 0;
FuzzerInjectionPoint(87);
    do {
FuzzerInjectionPoint(88);
        /01P(x)(x)(x)\3*\u0060/mvsgy;
FuzzerInjectionPoint(89);
        v88++;
FuzzerInjectionPoint(90);
    } while (v88 < 5)
FuzzerInjectionPoint(91);
    this.g = 536870887;
FuzzerInjectionPoint(92);
    this.a = 536870887;
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
new F0();
FuzzerInjectionPoint(95);
new F0();
FuzzerInjectionPoint(96);
new F0();
FuzzerInjectionPoint(97);
new WeakMap();
FuzzerInjectionPoint(98);
function f105(a106, a107) {
FuzzerInjectionPoint(99);
    return a106;
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
function f110() {
FuzzerInjectionPoint(102);
    return f105;
FuzzerInjectionPoint(103);
}
FuzzerInjectionPoint(104);
class C112 {

}
FuzzerInjectionPoint(106);
Object.defineProperty(Uint8ClampedArray, "toString", { writable: true, configurable: true, value: f110 });
FuzzerInjectionPoint(107);
class C117 extends Uint8ClampedArray {

    constructor(a119, a120) {
FuzzerInjectionPoint(109);
        super();
FuzzerInjectionPoint(110);
        function f121() {
FuzzerInjectionPoint(111);
            try {
FuzzerInjectionPoint(112);
                Object.defineProperty(C112, 256, { writable: true, configurable: true, value: Float64Array });
FuzzerInjectionPoint(113);
                Float64Array % 6;
FuzzerInjectionPoint(114);
                C117 << C117;
FuzzerInjectionPoint(115);
                0.4834352848245377 >= 6;
FuzzerInjectionPoint(116);
            } catch(e125) {
FuzzerInjectionPoint(117);
            }
FuzzerInjectionPoint(118);
            C112[1.0] = Uint16Array;
FuzzerInjectionPoint(119);
            function f126(a127) {
FuzzerInjectionPoint(120);
                return Uint8ClampedArray;
FuzzerInjectionPoint(121);
            }
FuzzerInjectionPoint(122);
            f126(a120, C112);
FuzzerInjectionPoint(123);
            return f110;
FuzzerInjectionPoint(124);
        }
FuzzerInjectionPoint(125);
        f121();
FuzzerInjectionPoint(126);
        %OptimizeMaglevOnNextCall(f121);
FuzzerInjectionPoint(127);
        f121();
FuzzerInjectionPoint(128);
    }

}
FuzzerInjectionPoint(130);
new C117();
FuzzerInjectionPoint(131);
new C117();