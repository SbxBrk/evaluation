
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(5);
        this != this;
FuzzerInjectionPoint(6);
        new Uint16Array(10);
FuzzerInjectionPoint(7);
        new Uint32Array(128);
FuzzerInjectionPoint(8);
        new BigUint64Array(16);
FuzzerInjectionPoint(9);
        return "d";
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v15 = new C3();
FuzzerInjectionPoint(13);
let v16 = new C3();
FuzzerInjectionPoint(14);
const v17 = new C3();
FuzzerInjectionPoint(15);
class C18 extends C3 {

    static #valueOf(a20, a21) {
FuzzerInjectionPoint(17);
        super[v16 = C3] = v17;
FuzzerInjectionPoint(18);
        ("b")[a21];
FuzzerInjectionPoint(19);
        typeof this === "undefined";
FuzzerInjectionPoint(20);
        return "b";
FuzzerInjectionPoint(21);
    }

    [v15] = v15;

    static ["d"];

    ["a"] = "a";

    static 16;

    static #d;

    [v16];

}
FuzzerInjectionPoint(29);
const v26 = new C18();
FuzzerInjectionPoint(30);
const v27 = new C18();
FuzzerInjectionPoint(31);
new C18();
FuzzerInjectionPoint(32);
function f29(a30, a31) {
FuzzerInjectionPoint(33);
    const v47 = {

        ...a30,

        c: v27,

        e: v27,

        __proto__: C3,

        [a30]: C3,

        ...a31,

        ["a"](a33, a34, a35, a36) {
FuzzerInjectionPoint(41);
            const v37 = (a38, a39, a40) => {
FuzzerInjectionPoint(42);
                C18--;
FuzzerInjectionPoint(43);
                return a33;
FuzzerInjectionPoint(44);
            };
FuzzerInjectionPoint(45);
            try { a33(); } catch (e) {}
FuzzerInjectionPoint(46);
            a36 = this;
FuzzerInjectionPoint(47);
            super[v26];
FuzzerInjectionPoint(48);
            /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(49);
            /Ua\Sc/udgiy;
FuzzerInjectionPoint(50);
            /[\0]/mdvsgiy;
FuzzerInjectionPoint(51);
            return C3;
FuzzerInjectionPoint(52);
        },

    };
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v48 = f29(C18, v16);
FuzzerInjectionPoint(56);
f29(C18, "b");
FuzzerInjectionPoint(57);
const v50 = f29("a", "b");
FuzzerInjectionPoint(58);
try { v50.expm1(v50, v16, v48, "a", "b"); } catch (e) {}
FuzzerInjectionPoint(59);
[-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(60);
[1.3487828874046755e+307,1000.0,0.8769554921247963,0.8450726927579159,0.7372829988312185,8.297456442527127e+306,-7.196878599047346e+307,5.0,-781133.9843141905];
FuzzerInjectionPoint(61);
[171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(62);
function f55() {
FuzzerInjectionPoint(63);
    return "a";
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
new f29(C18, v16);