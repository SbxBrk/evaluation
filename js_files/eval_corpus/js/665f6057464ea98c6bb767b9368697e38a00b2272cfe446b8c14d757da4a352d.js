
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v15 = {

        __proto__: "9",

        [1000.0]: 1000.0,

        p(a5, a6) {
FuzzerInjectionPoint(6);
        },

        get g() {
FuzzerInjectionPoint(8);
        },

        set f(a12) {
FuzzerInjectionPoint(10);
            this[6] >>= 1000.0;
FuzzerInjectionPoint(11);
            const t1 = super.d;
FuzzerInjectionPoint(12);
            delete t1?.h;
FuzzerInjectionPoint(13);
        },

        g: "9",

        9: 1000.0,

    };
FuzzerInjectionPoint(17);
    return v15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v22 = {

    15: -532849.2521237191,

    ..."TeAz",

    get f() {
FuzzerInjectionPoint(25);
        return "TeAz";
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
new Int16Array(255);
FuzzerInjectionPoint(29);
new Float64Array();
FuzzerInjectionPoint(30);
Array();
FuzzerInjectionPoint(31);
new Uint32Array(0);
FuzzerInjectionPoint(32);
class C38 {

    static #a = "symbol";

    static 6;

    123;

    ["symbol"] = 2.4749643264609624e+307;

    h;

    static {
FuzzerInjectionPoint(39);
        %VerifyType(this);
FuzzerInjectionPoint(40);
        this.g = 1157;
FuzzerInjectionPoint(41);
        class C44 {

        }
FuzzerInjectionPoint(43);
    }

    static #d = "symbol";

    4294967296;

    #e;

}
FuzzerInjectionPoint(48);
new C38();
FuzzerInjectionPoint(49);
[1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,-2.029997600504787,257.11901645965804];
FuzzerInjectionPoint(50);
[-4294967297,536870887,-53814];
FuzzerInjectionPoint(51);
[-9007199254740990,2147483649,1073741825,-1987992850,-37076];
FuzzerInjectionPoint(52);
[4096,512,2,54689,-28003,-5];
FuzzerInjectionPoint(53);
new constructor();
FuzzerInjectionPoint(54);
class C54 {

}
FuzzerInjectionPoint(56);
class C55 {

}
FuzzerInjectionPoint(58);
function f58(a59, a60, a61) {
FuzzerInjectionPoint(59);
    return { 6: Map, [982628288n]: Int8Array };
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
C38.__proto__ = "symbol";
FuzzerInjectionPoint(62);
const v65 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08,

    0x01, 0x60, 0x04, 0x7F, 0x7F, 0x7C, 0x7C, 0x00, 0x03, 0x01,

    0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01,

    0x00, 0x00, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));