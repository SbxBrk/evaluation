
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        set b(a4) {
FuzzerInjectionPoint(4);
            super[a4] = this;
FuzzerInjectionPoint(5);
        },

        ..."12",

        2477465264: 30899,

    };
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v6 = f0();
FuzzerInjectionPoint(12);
const v7 = f0();
FuzzerInjectionPoint(13);
const v8 = f0();
FuzzerInjectionPoint(14);
/W5(a)\1/mugiy;
FuzzerInjectionPoint(15);
const v10 = /a.N(?:ab|cde)abc|def|ghi+/musy;
FuzzerInjectionPoint(16);
const v11 = /([^123]*)/vsgy;
FuzzerInjectionPoint(17);
const v13 = new Map();
FuzzerInjectionPoint(18);
[[v6,Map],v13,v7,f0];
FuzzerInjectionPoint(19);
[v10,v10,v8];
FuzzerInjectionPoint(20);
class C17 {

    valueOf(a19, a20, a21) {
FuzzerInjectionPoint(22);
        function f22(a23, a24) {
FuzzerInjectionPoint(23);
            const t22 = "1073741823";
FuzzerInjectionPoint(24);
            delete t22.length;
FuzzerInjectionPoint(25);
            return v7;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        this.toString = f22;
FuzzerInjectionPoint(28);
        function f27(a28, a29) {
FuzzerInjectionPoint(29);
            Set();
FuzzerInjectionPoint(30);
            return v11;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        Symbol.toPrimitive;
FuzzerInjectionPoint(33);
        a21[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(34);
        let v35 = this;
FuzzerInjectionPoint(35);
        v35 = a20;
FuzzerInjectionPoint(36);
        try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(37);
        v6.a = Map;
FuzzerInjectionPoint(38);
        Object.defineProperty(a19, 9, { get: f0, set: f0 });
FuzzerInjectionPoint(39);
    }

    static #o(a38, a39, a40) {
FuzzerInjectionPoint(41);
        super.isFrozen(Map);
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
try { C17(); } catch (e) {}
FuzzerInjectionPoint(45);
const v43 = new C17();
FuzzerInjectionPoint(46);
const v44 = new C17();
FuzzerInjectionPoint(47);
try { v44.valueOf(v44, f0, f0); } catch (e) {}
FuzzerInjectionPoint(48);
new C17();
FuzzerInjectionPoint(49);
-4294967295 !== -4294967295;
FuzzerInjectionPoint(50);
try { Array.isArray(9007199254740992); } catch (e) {}
FuzzerInjectionPoint(51);
const v54 = Array(1);
FuzzerInjectionPoint(52);
try { v54.at(v54); } catch (e) {}
FuzzerInjectionPoint(53);
const v57 = [2,2,v54,"e"];
FuzzerInjectionPoint(54);
try { v57.reduceRight(v7); } catch (e) {}
FuzzerInjectionPoint(55);
const v59 = ["e"];
FuzzerInjectionPoint(56);
try { v59.every(v54); } catch (e) {}
FuzzerInjectionPoint(57);
try { v59.filter(v54); } catch (e) {}
FuzzerInjectionPoint(58);
class C62 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(62);
        Uint16Array(-4294967295, 9007199254740992, C62);
FuzzerInjectionPoint(63);
        Uint32Array();
FuzzerInjectionPoint(64);
    }

}
FuzzerInjectionPoint(66);
C62.length = C62;
FuzzerInjectionPoint(67);
new C62();
FuzzerInjectionPoint(68);
const v69 = new C62();
FuzzerInjectionPoint(69);
function f70() {
FuzzerInjectionPoint(70);
    class C73 {

        #e;

        static #c;

        get c() {
FuzzerInjectionPoint(74);
        }

    }
FuzzerInjectionPoint(76);
    const v75 = new C73();
FuzzerInjectionPoint(77);
    const v76 = new C73();
FuzzerInjectionPoint(78);
    const v77 = new C73();
FuzzerInjectionPoint(79);
    class C78 extends C73 {

        static #valueOf(a80, a81) {
FuzzerInjectionPoint(81);
            super[v76] = v77;
FuzzerInjectionPoint(82);
        }

        [v75] = v75;

        static ["d"];

        ["a"] = "a";

        static 16;

        static #d;

        [v76];

    }
FuzzerInjectionPoint(90);
    const v82 = new C78();
FuzzerInjectionPoint(91);
    const v83 = new C78();
FuzzerInjectionPoint(92);
    const v90 = {

        ...v8,

        c: v83,

        __proto__: C73,

        ["a"](a85, a86, a87, a88) {
FuzzerInjectionPoint(97);
            super[v82];
FuzzerInjectionPoint(98);
        },

    };
FuzzerInjectionPoint(100);
    return v43;
FuzzerInjectionPoint(101);
}
FuzzerInjectionPoint(102);
v69.constructor = f70;
FuzzerInjectionPoint(103);
const v91 = v69?.constructor;
FuzzerInjectionPoint(104);
try { v91(); } catch (e) {}
FuzzerInjectionPoint(105);
const v93 = new v91();
FuzzerInjectionPoint(106);
const v94 = v93?.constructor;
FuzzerInjectionPoint(107);
try { v94(); } catch (e) {}
FuzzerInjectionPoint(108);
const v96 = new C62();
FuzzerInjectionPoint(109);
class C97 extends C62 {

}
FuzzerInjectionPoint(111);
new C97();
FuzzerInjectionPoint(112);
new C97();
FuzzerInjectionPoint(113);
new C97();
FuzzerInjectionPoint(114);
function f101(a102, a103) {
FuzzerInjectionPoint(115);
}
FuzzerInjectionPoint(116);
const v104 = f101();
FuzzerInjectionPoint(117);
v104 ?? v104;
FuzzerInjectionPoint(118);
const v106 = f101();
FuzzerInjectionPoint(119);
let v107;
FuzzerInjectionPoint(120);
try { v107 = v106.expm1(); } catch (e) {}
FuzzerInjectionPoint(121);
v107 ?? v107;
FuzzerInjectionPoint(122);
const v109 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(123);
v109.constructor = f0;
FuzzerInjectionPoint(124);
const v110 = v109.flat();
FuzzerInjectionPoint(125);
try { v110.pop(); } catch (e) {}
FuzzerInjectionPoint(126);
const v112 = [171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(127);
const v113 = v112.with;
FuzzerInjectionPoint(128);
try { v113(v96, v112); } catch (e) {}
FuzzerInjectionPoint(129);
const t128 = "number";
FuzzerInjectionPoint(130);
t128[1] = "number";