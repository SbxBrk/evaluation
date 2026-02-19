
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
        Object.defineProperty(this, 2147483649, { writable: true, configurable: true, enumerable: true, get: f0, set: f0 });
FuzzerInjectionPoint(6);
        this.valueOf = super.c;
FuzzerInjectionPoint(7);
        [9007199254740991,-1307076998,2,-1604490127,53672,-4294967296,1024328638,-29124,5685];
FuzzerInjectionPoint(8);
        [7,57836];
FuzzerInjectionPoint(9);
        return [106959626,-5,10000,-32800,268435439];
FuzzerInjectionPoint(10);
    }

    static #a;

    static [8015] = 6;

    d;

}
FuzzerInjectionPoint(15);
const v11 = new C4();
FuzzerInjectionPoint(16);
const v12 = new C4();
FuzzerInjectionPoint(17);
let v13 = new C4();
FuzzerInjectionPoint(18);
class C17 extends C4 {

    constructor(a19, a20, a21, a22) {
FuzzerInjectionPoint(20);
        super();
FuzzerInjectionPoint(21);
        let v23;
FuzzerInjectionPoint(22);
        try { v23 = new a19(C17, a19); } catch (e) {}
FuzzerInjectionPoint(23);
        const v24 = %WasmArray();
FuzzerInjectionPoint(24);
        function F25(a27, a28, a29, a30) {
FuzzerInjectionPoint(25);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
            this.c = a29;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        new F25(6, 6, this, this);
FuzzerInjectionPoint(29);
        new F25(6, a22, this, v13);
FuzzerInjectionPoint(30);
        const v33 = new F25(6, C17, this, C17);
FuzzerInjectionPoint(31);
        v33[4096] >>= 2;
FuzzerInjectionPoint(32);
        try { a19(); } catch (e) {}
FuzzerInjectionPoint(33);
        delete C17?.[v23];
FuzzerInjectionPoint(34);
        a19 %= f0;
FuzzerInjectionPoint(35);
        %VerifyType(F25);
FuzzerInjectionPoint(36);
        v12.d;
FuzzerInjectionPoint(37);
        try { v12.throw_no_fallback(f0); } catch (e) {}
FuzzerInjectionPoint(38);
        let v38 = new WebAssembly.Memory({ initial: 8, maximum: 26558, address: 'i32' });
FuzzerInjectionPoint(39);
        delete a20[9];
FuzzerInjectionPoint(40);
        Object.defineProperty(this, "g", { configurable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(41);
    }

    536870887 = v12;

    c;

    [v12] = f0;

    set e(a41) {
FuzzerInjectionPoint(46);
        this == a41 ? this : a41;
FuzzerInjectionPoint(47);
    }

    b;

    static b;

}
FuzzerInjectionPoint(51);
const v44 = new C17(8015, C4, v13, v13);
FuzzerInjectionPoint(52);
const v45 = new C17(8015, v13, C4, v11);
FuzzerInjectionPoint(53);
new C17(8015, v11, v45, v11);
FuzzerInjectionPoint(54);
const v50 = [65535,-506594233,7,0,1484558058,-865541342];
FuzzerInjectionPoint(55);
[268435441,536870887,0];
FuzzerInjectionPoint(56);
[-1923873413,193001196,12,2,536870889,10];
FuzzerInjectionPoint(57);
class C53 {

    static e;

    set h(a55) {
FuzzerInjectionPoint(60);
        C53.toString = a55;
FuzzerInjectionPoint(61);
        this[255] = this;
FuzzerInjectionPoint(62);
        new Uint8Array();
FuzzerInjectionPoint(63);
        new Uint8Array(64);
FuzzerInjectionPoint(64);
        new BigInt64Array(9);
FuzzerInjectionPoint(65);
    }

}
FuzzerInjectionPoint(67);
const v68 = new C53();
FuzzerInjectionPoint(68);
new C53();
FuzzerInjectionPoint(69);
v44.b;
FuzzerInjectionPoint(70);
const v71 = new f0();
FuzzerInjectionPoint(71);
const v72 = %WasmStruct();
FuzzerInjectionPoint(72);
v11[1158] = v13 += v11;
FuzzerInjectionPoint(73);
const v73 = new C53();
FuzzerInjectionPoint(74);
[11648,65535,65536,60300,16,-2,-56311];
FuzzerInjectionPoint(75);
[9223372036854775807,9007199254740991];
FuzzerInjectionPoint(76);
const v76 = [16764,-2147483649,-9223372036854775808,1024,9748,536870887,-1919162870];
FuzzerInjectionPoint(77);
const v77 = [7,1073741823,9223372036854775807,-11,4294967297,54762];
FuzzerInjectionPoint(78);
const v78 = [9007199254740990,65536,-1912040811,536870888,-2526,2147483648,490691471,-11,333307350,-1262076378];
FuzzerInjectionPoint(79);
Object.defineProperty([1020978082,1185749877,1073741824,-46057,-9223372036854775807,4,1073741824,1268,443388003,1885777381], v76, { writable: true, configurable: true, enumerable: true, value: v76 });
FuzzerInjectionPoint(80);
const v80 = [v78,v77,-9223372036854775807n,v45,v77];
FuzzerInjectionPoint(81);
[v68,v13,v80,v78,v50];
FuzzerInjectionPoint(82);
[v50,v12,v80,v71];
FuzzerInjectionPoint(83);
let v85 = -45413;
FuzzerInjectionPoint(84);
const v87 = -(C53 ^ C53);
FuzzerInjectionPoint(85);
const v88 = +v87;
FuzzerInjectionPoint(86);
v85--;
FuzzerInjectionPoint(87);
Math.tanh(v87);
FuzzerInjectionPoint(88);
Math.fround(v88);
FuzzerInjectionPoint(89);
const v92 = delete v78?.length;
FuzzerInjectionPoint(90);
v77["keys"](...v77, -9007199254740991, v68, ...v50);
FuzzerInjectionPoint(91);
gc();
FuzzerInjectionPoint(92);
([-865879.4747004735]).fill(4294967296);
FuzzerInjectionPoint(93);
([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(94);
function F103() {
FuzzerInjectionPoint(95);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(96);
    this?.__lookupGetter__;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
-5.408569608087317 << -5.408569608087317;
FuzzerInjectionPoint(99);
let v108 = 0;
FuzzerInjectionPoint(100);
do {
FuzzerInjectionPoint(101);
    v108++;
FuzzerInjectionPoint(102);
} while ((() => {
FuzzerInjectionPoint(103);
        const v111 = v108 < 5;
FuzzerInjectionPoint(104);
        !v111;
FuzzerInjectionPoint(105);
        return v111;
FuzzerInjectionPoint(106);
    })())
FuzzerInjectionPoint(107);
try { v92(F103); } catch (e) {}
FuzzerInjectionPoint(108);
new C53();
FuzzerInjectionPoint(109);
typeof v73.h === "boolean";
FuzzerInjectionPoint(110);
Math.expm1(4294967296);