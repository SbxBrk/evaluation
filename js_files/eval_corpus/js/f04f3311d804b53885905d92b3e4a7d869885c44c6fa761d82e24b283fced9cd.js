
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 65536;
FuzzerInjectionPoint(2);
let v2 = 407.1194760553576;
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(5);
        const t4 = {};
FuzzerInjectionPoint(6);
        t4.c = this;
FuzzerInjectionPoint(7);
        Object.defineProperty({}, "c", { writable: true, enumerable: true, value: a5 });
FuzzerInjectionPoint(8);
    }

    m(a9, a10) {
FuzzerInjectionPoint(10);
        this % a9;
FuzzerInjectionPoint(11);
        a9.__proto__;
FuzzerInjectionPoint(12);
        a10.c = -3.0;
FuzzerInjectionPoint(13);
        return a9;
FuzzerInjectionPoint(14);
    }

    static set a(a14) {
FuzzerInjectionPoint(16);
        ({"g":v0,"h":v2,...a14} = a14);
FuzzerInjectionPoint(17);
        const v15 = { ...a14 };
FuzzerInjectionPoint(18);
        function f17(a18, a19) {
FuzzerInjectionPoint(19);
            return undefined;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        [5,-283318186,-268435456];
FuzzerInjectionPoint(22);
        [2147483648,-2147483649,-7,-9007199254740992,1000,4294967297,62846,49768,-46823588,1];
FuzzerInjectionPoint(23);
        [5,1932974624];
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C3();
FuzzerInjectionPoint(27);
new C3();
FuzzerInjectionPoint(28);
function F25() {
FuzzerInjectionPoint(29);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
    this.e = this;
FuzzerInjectionPoint(31);
    this.h = 8;
FuzzerInjectionPoint(32);
    this.e = 8;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v28 = new F25();
FuzzerInjectionPoint(35);
class C31 {

    constructor(a33, a34) {
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
const v36 = [-891396520];
FuzzerInjectionPoint(40);
const v37 = [60194,2147483647,1073741824];
FuzzerInjectionPoint(41);
function f38(a39) {
FuzzerInjectionPoint(42);
    const v42 = {

        f: a39,

        4: a39,

        __proto__: v28,

        ...v36,

        h: 573,

        a: BigUint64Array,

        [-4294967295](a41) {
FuzzerInjectionPoint(50);
        },

    };
FuzzerInjectionPoint(52);
    v42[65536] = v37;
FuzzerInjectionPoint(53);
    v42[65536] = v42;
FuzzerInjectionPoint(54);
    return v42;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f38(C31);
FuzzerInjectionPoint(57);
new C3();
FuzzerInjectionPoint(58);
/Rxyz{1,32}[02]/udsgi;
FuzzerInjectionPoint(59);
/OL/mugi;
FuzzerInjectionPoint(60);
/k4a||bc\p{Script_Extensions=Greek}/udiy;
FuzzerInjectionPoint(61);
/j(x)(x)(x)\2/dvy;
FuzzerInjectionPoint(62);
/i/mds;
FuzzerInjectionPoint(63);
/ppa\nb\bc+/dvgy;
FuzzerInjectionPoint(64);
const v51 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(65);
function f52(a53, a54, a55) {
FuzzerInjectionPoint(66);
    const v57 = 7517 / a53;
FuzzerInjectionPoint(67);
    v57 >> v57;
FuzzerInjectionPoint(68);
    +v57;
FuzzerInjectionPoint(69);
    500 ** 500;
FuzzerInjectionPoint(70);
    function f62() {
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    const v69 = ("p").localeCompare(4294967295);
FuzzerInjectionPoint(73);
    const v71 = Array(43280);
FuzzerInjectionPoint(74);
    const v81 = {

        256: f62,

        __proto__: v71,

        [19684](a75, a76) {
FuzzerInjectionPoint(78);
            while ((() => {
FuzzerInjectionPoint(79);
                    v69[1824559342] = this;
FuzzerInjectionPoint(80);
                    return 0;
FuzzerInjectionPoint(81);
                })()) {
FuzzerInjectionPoint(82);
                function f78() {
FuzzerInjectionPoint(83);
                }
FuzzerInjectionPoint(84);
            }
FuzzerInjectionPoint(85);
        },

        8: -21048,

        [v69](a80) {
FuzzerInjectionPoint(88);
        },

        264253359: f62,

    };
FuzzerInjectionPoint(91);
    return f52;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
f52(f52, f52, f52);
FuzzerInjectionPoint(94);
f52(v51);
FuzzerInjectionPoint(95);
%OptimizeMaglevOnNextCall(f52);
FuzzerInjectionPoint(96);
for (const v85 of "execution") {
FuzzerInjectionPoint(97);
    gc("async");
FuzzerInjectionPoint(98);
}