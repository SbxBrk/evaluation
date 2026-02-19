
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

    static toString(a6) {
FuzzerInjectionPoint(5);
        this.valueOf = super.c;
FuzzerInjectionPoint(6);
        [9007199254740991,-1307076998,2,-1604490127,53672,-4294967296,1024328638,-29124,5685];
FuzzerInjectionPoint(7);
        [106959626,-5,10000,-32800,268435439];
FuzzerInjectionPoint(8);
    }

    static #a;

    static [8015] = 6;

    d;

}
FuzzerInjectionPoint(13);
const v10 = new C4();
FuzzerInjectionPoint(14);
const v11 = new C4();
FuzzerInjectionPoint(15);
let v12 = new C4();
FuzzerInjectionPoint(16);
class C16 extends C4 {

    constructor(a18, a19, a20, a21) {
FuzzerInjectionPoint(18);
        super();
FuzzerInjectionPoint(19);
        let v22;
FuzzerInjectionPoint(20);
        try { v22 = a18(C16); } catch (e) {}
FuzzerInjectionPoint(21);
        const v23 = %WasmArray();
FuzzerInjectionPoint(22);
        function F24(a26, a27, a28, a29) {
FuzzerInjectionPoint(23);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
            this.c = a28;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v30 = new F24(6, 6, this, this);
FuzzerInjectionPoint(27);
        new F24(6, a21, this, v12);
FuzzerInjectionPoint(28);
        const v32 = new F24(2, C16, this, C16);
FuzzerInjectionPoint(29);
        v32[4096] >>= 2;
FuzzerInjectionPoint(30);
        try { v30(); } catch (e) {}
FuzzerInjectionPoint(31);
        const v34 = delete C16[v22];
FuzzerInjectionPoint(32);
        %VerifyType(a20);
FuzzerInjectionPoint(33);
        this.d;
FuzzerInjectionPoint(34);
        try { v34.throw_no_fallback(f0); } catch (e) {}
FuzzerInjectionPoint(35);
        delete a19[9];
FuzzerInjectionPoint(36);
        Object.defineProperty(this, "g", { configurable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(37);
    }

    c;

    [v11] = f0;

    set e(a39) {
FuzzerInjectionPoint(41);
        this == a39;
FuzzerInjectionPoint(42);
    }

    static b;

}
FuzzerInjectionPoint(45);
const v41 = new C16(8015, v12, C4, v10);
FuzzerInjectionPoint(46);
new C16(8015, -9223372036854775807n, v41, v10);
FuzzerInjectionPoint(47);
const v44 = [65535,-506594233,7,0,1484558058,-865541342];
FuzzerInjectionPoint(48);
[268435441,536870887,0];
FuzzerInjectionPoint(49);
[-1923873413,193001196,12,2,536870889,10];
FuzzerInjectionPoint(50);
class C47 {

    static e;

    set h(a49) {
FuzzerInjectionPoint(53);
        C47.toString = a49;
FuzzerInjectionPoint(54);
        this[255] = this;
FuzzerInjectionPoint(55);
        C47();
FuzzerInjectionPoint(56);
        new Uint8Array(64);
FuzzerInjectionPoint(57);
        new BigInt64Array(9);
FuzzerInjectionPoint(58);
    }

}
FuzzerInjectionPoint(60);
const v60 = new C47();
FuzzerInjectionPoint(61);
new C47();
FuzzerInjectionPoint(62);
const v62 = f0();
FuzzerInjectionPoint(63);
const v63 = %WasmStruct();
FuzzerInjectionPoint(64);
v12 += v10;
FuzzerInjectionPoint(65);
const v64 = [11648,65535,65536,60300,16,-2,-56311];
FuzzerInjectionPoint(66);
[9223372036854775807,9007199254740991];
FuzzerInjectionPoint(67);
const v66 = [16764,-2147483649,-9223372036854775808,1024,9748,536870887,-1919162870];
FuzzerInjectionPoint(68);
const v67 = [7,1073741823,9223372036854775807,-11,4294967297,54762];
FuzzerInjectionPoint(69);
const v68 = [9007199254740990,65536,-1912040811,536870888,-2526,2147483648,490691471,-11,333307350,-1262076378];
FuzzerInjectionPoint(70);
[1020978082,1185749877,1073741824,-46057,-9223372036854775807,4,1073741824,1268,443388003,1885777381];
FuzzerInjectionPoint(71);
Object.defineProperty(v64, v66, { writable: true, configurable: true, enumerable: true, value: v66 });
FuzzerInjectionPoint(72);
const v70 = [v68,v67,-9223372036854775807n,v41,v67];
FuzzerInjectionPoint(73);
[v60,v12,v70,v68,v44];
FuzzerInjectionPoint(74);
[v44,v11,v70,v62];
FuzzerInjectionPoint(75);
let v75 = -45413;
FuzzerInjectionPoint(76);
const v77 = -(v11 ^ C47);
FuzzerInjectionPoint(77);
v75--;
FuzzerInjectionPoint(78);
Math.fround(v77);
FuzzerInjectionPoint(79);
function F81() {
FuzzerInjectionPoint(80);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
let v83 = 0;
FuzzerInjectionPoint(83);
do {
FuzzerInjectionPoint(84);
    v83++;
FuzzerInjectionPoint(85);
} while ((() => {
FuzzerInjectionPoint(86);
        const v86 = v83 < 5;
FuzzerInjectionPoint(87);
        !v86;
FuzzerInjectionPoint(88);
        return v86;
FuzzerInjectionPoint(89);
    })())
FuzzerInjectionPoint(90);
try { v75(v63); } catch (e) {}
FuzzerInjectionPoint(91);
new C47();
FuzzerInjectionPoint(92);
C47.h;
FuzzerInjectionPoint(93);
typeof -6 === "boolean";
FuzzerInjectionPoint(94);
Math.expm1(4294967296);