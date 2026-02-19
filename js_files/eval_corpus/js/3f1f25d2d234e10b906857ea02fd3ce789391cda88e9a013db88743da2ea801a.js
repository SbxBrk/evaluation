
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #d = -2;

    static {
FuzzerInjectionPoint(4);
        this.length;
FuzzerInjectionPoint(5);
        let v6;
FuzzerInjectionPoint(6);
        try { v6 = new this(3, -2, this, 780.3924987268579); } catch (e) {}
FuzzerInjectionPoint(7);
        const v7 = v6?.constructor;
FuzzerInjectionPoint(8);
        try { new v7(); } catch (e) {}
FuzzerInjectionPoint(9);
        const v9 = %WasmArray();
FuzzerInjectionPoint(10);
        try { v6(3, v9); } catch (e) {}
FuzzerInjectionPoint(11);
    }

    static get b() {
FuzzerInjectionPoint(13);
        this[this] = 3;
FuzzerInjectionPoint(14);
        for (let v12 = 0; v12 < 32; v12++) {
FuzzerInjectionPoint(15);
            this["p" + v12] = v12;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return -2;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v15 = new C3();
FuzzerInjectionPoint(21);
new C3();
FuzzerInjectionPoint(22);
const v17 = new C3();
FuzzerInjectionPoint(23);
try { v17.hasOwnProperty(v17); } catch (e) {}
FuzzerInjectionPoint(24);
let v19;
FuzzerInjectionPoint(25);
try { v19 = v17.valueOf(); } catch (e) {}
FuzzerInjectionPoint(26);
const v20 = v19?.constructor;
FuzzerInjectionPoint(27);
function f21() {
FuzzerInjectionPoint(28);
    const v24 = {

        get b() {
FuzzerInjectionPoint(30);
            return f21;
FuzzerInjectionPoint(31);
        },

        d: 0.49564533636201014,

    };
FuzzerInjectionPoint(34);
    return f21;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
try { new v20(); } catch (e) {}
FuzzerInjectionPoint(37);
const v26 = [4294967296,255,-11547194,-2041099974];
FuzzerInjectionPoint(38);
const v27 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(39);
try { v27.reduceRight(780.3924987268579); } catch (e) {}
FuzzerInjectionPoint(40);
[5,-29930,-2054766644,37328,5,3,-4,1000,-6807,-2147483647];
FuzzerInjectionPoint(41);
class C30 extends C3 {

    static toString(a32, a33) {
FuzzerInjectionPoint(43);
        [this];
FuzzerInjectionPoint(44);
        [3,C3,780.3924987268579,[this,v17,v15,780.3924987268579],a33];
FuzzerInjectionPoint(45);
        return v27;
FuzzerInjectionPoint(46);
    }

    get g() {
FuzzerInjectionPoint(48);
        v17[14] = v17;
FuzzerInjectionPoint(49);
        const v38 = this === v26;
FuzzerInjectionPoint(50);
        C3[512] = -2;
FuzzerInjectionPoint(51);
        try { v17.all(v27, this, -2, v38, this); } catch (e) {}
FuzzerInjectionPoint(52);
        return 268435440n;
FuzzerInjectionPoint(53);
    }

}
FuzzerInjectionPoint(55);
C30.b = C30;
FuzzerInjectionPoint(56);
C30.prototype = C30;
FuzzerInjectionPoint(57);
new C30();
FuzzerInjectionPoint(58);
new C30();
FuzzerInjectionPoint(59);
const v45 = new C30();
FuzzerInjectionPoint(60);
const v46 = v45?.constructor;
FuzzerInjectionPoint(61);
try { new v46(); } catch (e) {}
FuzzerInjectionPoint(62);
function F48(a50, a51) {
FuzzerInjectionPoint(63);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
    this.f = a50;
FuzzerInjectionPoint(65);
    this.g = a50;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
const v53 = Symbol.iterator;
FuzzerInjectionPoint(68);
const v55 = {

    [v53]() {
FuzzerInjectionPoint(70);
    },

};
FuzzerInjectionPoint(72);
-4294967297 - -4294967297;
FuzzerInjectionPoint(73);
const v59 = [25981,4294967295,6,-7711,-2147483649,4];
FuzzerInjectionPoint(74);
const v60 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(75);
try { v60.fill(v60); } catch (e) {}
FuzzerInjectionPoint(76);
let v62 = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(77);
const v63 = [16,-15,268435441,-10,0];
FuzzerInjectionPoint(78);
let v64;
FuzzerInjectionPoint(79);
try { v64 = v63.every(v17); } catch (e) {}
FuzzerInjectionPoint(80);
v64 ?? v64;
FuzzerInjectionPoint(81);
function F66(a68, a69) {
FuzzerInjectionPoint(82);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(83);
    const v70 = this?.__lookupSetter__;
FuzzerInjectionPoint(84);
    try { new v70(v46); } catch (e) {}
FuzzerInjectionPoint(85);
    a69 >>> a69;
FuzzerInjectionPoint(86);
    let v73 = a69--;
FuzzerInjectionPoint(87);
    v73--;
FuzzerInjectionPoint(88);
    this.c = a69;
FuzzerInjectionPoint(89);
    this.e = v62;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
F66.arguments = F66;
FuzzerInjectionPoint(92);
const v75 = new F66(v60, 4);
FuzzerInjectionPoint(93);
v75.c = v75;
FuzzerInjectionPoint(94);
let v76 = new F66(v59, -4294967297);
FuzzerInjectionPoint(95);
({"length":v62,...v76} = v63);
FuzzerInjectionPoint(96);
class C77 extends F66 {

    7;

}
FuzzerInjectionPoint(99);
const v78 = new C77();
FuzzerInjectionPoint(100);
const v79 = v78[7];
FuzzerInjectionPoint(101);
v79 ?? v79;
FuzzerInjectionPoint(102);
const v81 = new C77();
FuzzerInjectionPoint(103);
const v82 = v81[7];
FuzzerInjectionPoint(104);
v82 ?? v82;
FuzzerInjectionPoint(105);
new C77();