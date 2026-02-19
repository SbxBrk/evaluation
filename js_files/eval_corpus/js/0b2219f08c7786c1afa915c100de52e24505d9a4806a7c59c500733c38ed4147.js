
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
new C2();
FuzzerInjectionPoint(4);
new C2();
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
class C9 {

    #p(a11, a12) {
FuzzerInjectionPoint(8);
        for (let i15 = 0, i16 = 10; i15 < i16; i15++, i16--) {
FuzzerInjectionPoint(9);
            (a11 || 1073741825) % a11++;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a12;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C9();
FuzzerInjectionPoint(15);
new C9();
FuzzerInjectionPoint(16);
new C9();
FuzzerInjectionPoint(17);
const v37 = new Map();
FuzzerInjectionPoint(18);
class C38 extends Map {

    #p(a40) {
FuzzerInjectionPoint(20);
        for (const v41 of a40) {
FuzzerInjectionPoint(21);
            const v46 = {

                set d(a45) {
FuzzerInjectionPoint(23);
                },

            };
FuzzerInjectionPoint(25);
            class C55 {

                static [65535] = 16;

                128;

                [257];

            }
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }

    static {
FuzzerInjectionPoint(33);
        let v57;
FuzzerInjectionPoint(34);
        try { v57 = v37(); } catch (e) {}
FuzzerInjectionPoint(35);
        v57 ?? v57;
FuzzerInjectionPoint(36);
        const v62 = { execution: "async", type: "major" };
FuzzerInjectionPoint(37);
        v62.f = v62;
FuzzerInjectionPoint(38);
        const v63 = gc(v62);
FuzzerInjectionPoint(39);
        try { v63.then("async", this); } catch (e) {}
FuzzerInjectionPoint(40);
    }

    [Map];

}
FuzzerInjectionPoint(43);
try { new C38(); } catch (e) {}
FuzzerInjectionPoint(44);
new C38();
FuzzerInjectionPoint(45);
new C38();
FuzzerInjectionPoint(46);
const v68 = new C38();
FuzzerInjectionPoint(47);
class C72 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(51);
        Uint16Array(-4294967295, 9007199254740992, C72);
FuzzerInjectionPoint(52);
        Uint32Array("e", 9007199254740992, 9007199254740992);
FuzzerInjectionPoint(53);
    }

    get g() {
FuzzerInjectionPoint(55);
        const t54 = "f9d";
FuzzerInjectionPoint(56);
        t54[-1] = this;
FuzzerInjectionPoint(57);
        return C9;
FuzzerInjectionPoint(58);
    }

    f = -0.0;

}
FuzzerInjectionPoint(61);
try { v68.get(v68); } catch (e) {}
FuzzerInjectionPoint(62);
try { new Float64Array(Float64Array, Map, Float64Array); } catch (e) {}
FuzzerInjectionPoint(63);
new Float64Array(1223);
FuzzerInjectionPoint(64);
new Uint32Array(6);
FuzzerInjectionPoint(65);
16 % 16;
FuzzerInjectionPoint(66);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(67);
function f91(a92) {
FuzzerInjectionPoint(68);
    return a92;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
Symbol.match;
FuzzerInjectionPoint(71);
const v97 = Symbol.iterator;
FuzzerInjectionPoint(72);
const v101 = {

    [v97]() {
FuzzerInjectionPoint(74);
        const v100 = {

            next() {
FuzzerInjectionPoint(76);
                return this;
FuzzerInjectionPoint(77);
            },

        };
FuzzerInjectionPoint(79);
        return v100;
FuzzerInjectionPoint(80);
    },

};
FuzzerInjectionPoint(82);
class C102 {

    static {
FuzzerInjectionPoint(84);
        const v105 = { __proto__: Array };
FuzzerInjectionPoint(85);
        const v108 = new BigUint64Array(10);
FuzzerInjectionPoint(86);
        new BigInt64Array(v108);
FuzzerInjectionPoint(87);
        this.a = this;
FuzzerInjectionPoint(88);
        function f111(a112, a113, a114, a115) {
FuzzerInjectionPoint(89);
            a112--;
FuzzerInjectionPoint(90);
            a114.b = a114;
FuzzerInjectionPoint(91);
            a115 ?? a115;
FuzzerInjectionPoint(92);
            try {
FuzzerInjectionPoint(93);
                [] = a114;
FuzzerInjectionPoint(94);
                const v118 = new f111(C102, f111, a113, a112);
FuzzerInjectionPoint(95);
                v118 < Symbol ? v118 : Symbol;
FuzzerInjectionPoint(96);
                a112[9] /= f91;
FuzzerInjectionPoint(97);
            } catch(e121) {
FuzzerInjectionPoint(98);
            }
FuzzerInjectionPoint(99);
            const v122 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(100);
            for (let v123 = 0; v123 < 10; v123++) {
FuzzerInjectionPoint(101);
                [v122[v123]];
FuzzerInjectionPoint(102);
            }
FuzzerInjectionPoint(103);
            return this;
FuzzerInjectionPoint(104);
        }
FuzzerInjectionPoint(105);
        f111(13n, 256n, v101);
FuzzerInjectionPoint(106);
    }

}
FuzzerInjectionPoint(108);
try { new C102(); } catch (e) {}
FuzzerInjectionPoint(109);
const v128 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(110);
for (let v129 = 0; v129 < 10; v129++) {
FuzzerInjectionPoint(111);
    v129 >>> v129;
FuzzerInjectionPoint(112);
    const v132 = new Float64Array();
FuzzerInjectionPoint(113);
    v132.h = {};
FuzzerInjectionPoint(114);
    const v134 = v128[v129];
FuzzerInjectionPoint(115);
    v134 !== v134;
FuzzerInjectionPoint(116);
    const v136 = [v134];
FuzzerInjectionPoint(117);
    v136[0] = v136;
FuzzerInjectionPoint(118);
}