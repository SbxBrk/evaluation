
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[(?:a{5,1000000}){3,1000000}]/usiy;
FuzzerInjectionPoint(2);
/iUa{,}R(?: foo )/iy;
FuzzerInjectionPoint(3);
const v5 = /{}[\0]TClf((((.).).).)/dsgy;
FuzzerInjectionPoint(4);
const v6 = [512,-26434,1522583227,-37613,-134125397,65536,4,36536,268435439,1073741823];
FuzzerInjectionPoint(5);
const v7 = [-12416,-633675780,50750,1024,129,6,-65535,268435456,-13];
FuzzerInjectionPoint(6);
const v8 = [-1024,1773424870,-111588542,767085221,1024,4294967296,1073741824,-9,-9007199254740991];
FuzzerInjectionPoint(7);
class C9 {

    g = v8;

    #b = v8;

    static #a;

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        const v13 = %WasmStruct();
FuzzerInjectionPoint(13);
        this.c = v8;
FuzzerInjectionPoint(14);
        try { v6.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(15);
    }

    static a;

    static [v5];

    static #d = 1000000.0;

}
FuzzerInjectionPoint(20);
new C9(v6, 1000.0);
FuzzerInjectionPoint(21);
const v16 = new C9(v8, v6);
FuzzerInjectionPoint(22);
new C9(v7, v16);
FuzzerInjectionPoint(23);
[-582.6433637467333,-680.832420707423,4.168370292366486,1000.0];
FuzzerInjectionPoint(24);
[-3.047720764136006e+307,1.7976931348623157e+308,-0.0];
FuzzerInjectionPoint(25);
const v20 = [0.28838605983577303];
FuzzerInjectionPoint(26);
const v25 = new WeakSet();
FuzzerInjectionPoint(27);
function f26(a27, a28) {
FuzzerInjectionPoint(28);
    return { e: a27, f: v20, h: v25, e: v25 };
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v30 = f26(1585263427, 1585263427);
FuzzerInjectionPoint(31);
f26(1585263427, 1585263427);
FuzzerInjectionPoint(32);
const v32 = f26(-55019, 1091195158);
FuzzerInjectionPoint(33);
const v35 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(34);
const v36 = [-16787,-1098236850];
FuzzerInjectionPoint(35);
const v37 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(36);
function F38(a40, a41) {
FuzzerInjectionPoint(37);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
    this.toPrimitive = a40;
FuzzerInjectionPoint(39);
    const v42 = (1000.0).a;
FuzzerInjectionPoint(40);
    v32[a41];
FuzzerInjectionPoint(41);
    [v42,v30,a41];
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
new F38(v36, f26, v37, v25);
FuzzerInjectionPoint(44);
const v46 = new F38(v35, v35);
FuzzerInjectionPoint(45);
const v50 = [v35,2.220446049250313e-16,0.7445986454425726,v36,-207.33561035990272];
FuzzerInjectionPoint(46);
try { v50.toLocaleString(9); } catch (e) {}
FuzzerInjectionPoint(47);
[v46,v36,v50,-207.33561035990272,v37];
FuzzerInjectionPoint(48);
[-207.33561035990272,v36,f26,v46];
FuzzerInjectionPoint(49);
gc() instanceof C9;
FuzzerInjectionPoint(50);
gc({ execution: "async" });