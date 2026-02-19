
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {

    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this?.__defineGetter__;
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    9007199254740992n * 9007199254740992n;

    const v10 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];

    const v11 = [-2147483647,45513,268435440,-366628631,-536870912];

    function f12(a13, a14) {

        try { a13.keys(); } catch (e) {}
FuzzerInjectionPoint(10);
        let v16;
FuzzerInjectionPoint(11);
        try { v16 = a13.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
        try { v16.blink(); } catch (e) {}
FuzzerInjectionPoint(13);
        const v18 = a14?.forEach;
FuzzerInjectionPoint(14);
        v18.name;
FuzzerInjectionPoint(15);
        let v20;
FuzzerInjectionPoint(16);
        try { v20 = v18(f12); } catch (e) {}
FuzzerInjectionPoint(17);
        v20 ?? v20;
FuzzerInjectionPoint(18);
        const v27 = {

            [a13]: v11,

            a: v11,

            c: v10,

            n(a23) {
FuzzerInjectionPoint(23);
                return a13;

            },

        };
FuzzerInjectionPoint(26);
        return f12;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    try { new a5("34130", "4"); } catch (e) {}
FuzzerInjectionPoint(29);
    let v29;
FuzzerInjectionPoint(30);
    try { v29 = a5.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(31);
    v29.c = "34130";

    this.b = "34130";
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
new F3("34130");
FuzzerInjectionPoint(35);
new F3("34130");

const v32 = new F3("4");
FuzzerInjectionPoint(37);
let v35;
FuzzerInjectionPoint(38);
try { v35 = ("-3").toLocaleLowerCase(); } catch (e) {}

const v37 = [2009526439,1024];
FuzzerInjectionPoint(40);
try { v35.reduceRight("-3"); } catch (e) {}
FuzzerInjectionPoint(41);
[-21433,9223372036854775807,-9223372036854775807];
FuzzerInjectionPoint(42);
[-1847285371,268435439,1024,268435439,56024,-6];
FuzzerInjectionPoint(43);
const t40 = "4";
FuzzerInjectionPoint(44);
t40.prototype = v32;
FuzzerInjectionPoint(45);
const v42 = new BigUint64Array();
FuzzerInjectionPoint(46);
class C43 {

}
FuzzerInjectionPoint(48);
v42.__proto__ = C43;
FuzzerInjectionPoint(49);
const v45 = Array(Array);
FuzzerInjectionPoint(50);
const v46 = { __proto__: v45 };
FuzzerInjectionPoint(51);
function f48(a49) {
FuzzerInjectionPoint(52);
    const v52 = {

        f: a49,

        ["4"](a51) {
FuzzerInjectionPoint(55);
        },

    };

    v52.f = v52;
FuzzerInjectionPoint(58);
    const v56 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x0E, 0x02, 0x7F, 0x01, 0x41, 0x08,

        0x0B, 0x7D, 0x01, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x0B, 0x07,

        0x13, 0x03, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x03, 0x77,

        0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(67);
    const t73 = -4294967295;
FuzzerInjectionPoint(68);
    t73[65536] = BigUint64Array;

    return v52;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
try { new f48("34130"); } catch (e) {}
FuzzerInjectionPoint(72);
f48(v37);
FuzzerInjectionPoint(73);
const v59 = f48();
FuzzerInjectionPoint(74);
const v61 = new Date();

v61.setUTCSeconds();
FuzzerInjectionPoint(76);
try { ("n").prototype(); } catch (e) {}
FuzzerInjectionPoint(77);
const v66 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

const v68 = [-1000000.0];

const v69 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(80);
const v70 = {

    h: v68,

    ...v66,

    [2]: 268435456,

    c: "34130",

    2: "34130",

    b: v69,

    ...v68,

    e: -4,

};
FuzzerInjectionPoint(90);
v59[65536] = v59;
FuzzerInjectionPoint(91);
%OptimizeFunctionOnNextCall(f48);
FuzzerInjectionPoint(92);
f48();