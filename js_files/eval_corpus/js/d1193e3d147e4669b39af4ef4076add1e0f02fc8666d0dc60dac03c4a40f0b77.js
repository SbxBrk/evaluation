
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        set b(a5) {
FuzzerInjectionPoint(4);
            super[a5] = this;
FuzzerInjectionPoint(5);
            for (let v6 = 0; v6 < 10; v6++) {
FuzzerInjectionPoint(6);
                a5["p" + v6] = v6;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

        b: 30899,

        ..."12",

        [2.220446049250313e-16]: 30899,

        f: 30899,

        __proto__: "12",

        2477465264: 30899,

        c: 2.220446049250313e-16,

    };
FuzzerInjectionPoint(17);
    return v9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v10 = f0();
FuzzerInjectionPoint(20);
const v11 = f0();
FuzzerInjectionPoint(21);
const v12 = f0();
FuzzerInjectionPoint(22);
/W5(a)\1/mugiy;
FuzzerInjectionPoint(23);
const v14 = /a.N(?:ab|cde)abc|def|ghi+/musy;
FuzzerInjectionPoint(24);
const v15 = /([^123]*)/vsgy;
FuzzerInjectionPoint(25);
const v17 = new Map();
FuzzerInjectionPoint(26);
[[v10,Map],v17,v11,f0];
FuzzerInjectionPoint(27);
[v14,v14,v12];
FuzzerInjectionPoint(28);
class C21 {

    valueOf(a23, a24, a25) {
FuzzerInjectionPoint(30);
        let v26 = this;
FuzzerInjectionPoint(31);
        v26 = a24;
FuzzerInjectionPoint(32);
        try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(33);
        v10.a = Map;
FuzzerInjectionPoint(34);
        Object.defineProperty(a23, 9, { get: f0, set: f0 });
FuzzerInjectionPoint(35);
        return ++a25;
FuzzerInjectionPoint(36);
    }

    static #o(a30, a31, a32) {
FuzzerInjectionPoint(38);
        try {
FuzzerInjectionPoint(39);
            super.isFrozen(Map, a30);
FuzzerInjectionPoint(40);
        } catch(e34) {
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        const v35 = delete a30[536870887];
FuzzerInjectionPoint(43);
        v35 == v35;
FuzzerInjectionPoint(44);
        return v15;
FuzzerInjectionPoint(45);
    }

}
FuzzerInjectionPoint(47);
new C21();
FuzzerInjectionPoint(48);
new C21();
FuzzerInjectionPoint(49);
new C21();
FuzzerInjectionPoint(50);
-4294967295 !== -4294967295;
FuzzerInjectionPoint(51);
try { Array.isArray(9007199254740992); } catch (e) {}
FuzzerInjectionPoint(52);
const v47 = Array(1);
FuzzerInjectionPoint(53);
try { v47.at(v47); } catch (e) {}
FuzzerInjectionPoint(54);
[2,2,v47,"e"];
FuzzerInjectionPoint(55);
const v51 = ["e"];
FuzzerInjectionPoint(56);
try { v51.filter(v47); } catch (e) {}
FuzzerInjectionPoint(57);
class C53 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(61);
        Uint16Array(-4294967295, 9007199254740992, C53);
FuzzerInjectionPoint(62);
        Uint32Array("e", 9007199254740992, 9007199254740992);
FuzzerInjectionPoint(63);
    }

}
FuzzerInjectionPoint(65);
C53.length = C53;
FuzzerInjectionPoint(66);
new C53();
FuzzerInjectionPoint(67);
const v60 = new C53();
FuzzerInjectionPoint(68);
const t67 = v60?.constructor;
FuzzerInjectionPoint(69);
new t67();
FuzzerInjectionPoint(70);
new C53();
FuzzerInjectionPoint(71);
class C64 extends C53 {

}
FuzzerInjectionPoint(73);
new C64();
FuzzerInjectionPoint(74);
new C64();
FuzzerInjectionPoint(75);
new C64();
FuzzerInjectionPoint(76);
function f68(a69, a70) {
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f68();
FuzzerInjectionPoint(79);
const v72 = f68();
FuzzerInjectionPoint(80);
try { v72.expm1(); } catch (e) {}
FuzzerInjectionPoint(81);
const v74 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(82);
try { v74.flat(); } catch (e) {}
FuzzerInjectionPoint(83);
[171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(84);
const t82 = "number";
FuzzerInjectionPoint(85);
t82[1] = "number";