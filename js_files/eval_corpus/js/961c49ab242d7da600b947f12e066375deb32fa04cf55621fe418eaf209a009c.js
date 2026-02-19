
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = -61509;
FuzzerInjectionPoint(4);
    this.e = -61509;
FuzzerInjectionPoint(5);
    this.f = -61509;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
const v6 = [v5,v5,v5,v5];
FuzzerInjectionPoint(11);
try { v6.flat(); } catch (e) {}
FuzzerInjectionPoint(12);
const v8 = [v6,v6];
FuzzerInjectionPoint(13);
[v8,F0,F0,v8,F0];
FuzzerInjectionPoint(14);
const v13 = [536870912,9,-37599,-268435456];
FuzzerInjectionPoint(15);
[1073741825];
FuzzerInjectionPoint(16);
[-1,1,128,-46239,-9223372036854775808,-16,268435441,4];
FuzzerInjectionPoint(17);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(18);
    a18.e = a18;
FuzzerInjectionPoint(19);
    a19 - a19;
FuzzerInjectionPoint(20);
    const v35 = {

        toString(a22, a23, a24) {
FuzzerInjectionPoint(22);
            %VerifyType(a23);
FuzzerInjectionPoint(23);
            const v25 = super[v13];
FuzzerInjectionPoint(24);
            let v26;
FuzzerInjectionPoint(25);
            try { v26 = new v25(v25, 268435456, a24, a22, v13); } catch (e) {}
FuzzerInjectionPoint(26);
            a18[2] = v26;
FuzzerInjectionPoint(27);
            a17[6] = v5;
FuzzerInjectionPoint(28);
            return a22;
FuzzerInjectionPoint(29);
        },

        get f() {
FuzzerInjectionPoint(31);
            const v32 = new ArrayBuffer(227, { maxByteLength: 227 });
FuzzerInjectionPoint(32);
            const v34 = new Float32Array(v32);
FuzzerInjectionPoint(33);
            return v34;
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    try { v35.toString(a17, a17, a18); } catch (e) {}
FuzzerInjectionPoint(37);
    return v35;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f16(v4, v4, 8);
FuzzerInjectionPoint(40);
const v38 = f16(v3, v5, 9);
FuzzerInjectionPoint(41);
try { v38.toString(v5, v5, v4); } catch (e) {}
FuzzerInjectionPoint(42);
f16(v5, v5, 9);
FuzzerInjectionPoint(43);
const v43 = new Uint32Array();
FuzzerInjectionPoint(44);
try { v43.values(); } catch (e) {}
FuzzerInjectionPoint(45);
new Int16Array();
FuzzerInjectionPoint(46);
new Uint32Array();
FuzzerInjectionPoint(47);
const v55 = {

    [Set](a53, a54) {
FuzzerInjectionPoint(49);
    },

};
FuzzerInjectionPoint(51);
"9" == "9";
FuzzerInjectionPoint(52);
Int32Array[11] = "9";
FuzzerInjectionPoint(53);
const v62 = new Int32Array();
FuzzerInjectionPoint(54);
try { v62.entries(); } catch (e) {}
FuzzerInjectionPoint(55);
Array.d = Array;
FuzzerInjectionPoint(56);
function f67() {
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
function f68(a69) {
FuzzerInjectionPoint(59);
    for (let v70 = 0; v70 < 5; v70++) {
FuzzerInjectionPoint(60);
        Uint8ClampedArray();
FuzzerInjectionPoint(61);
        new Float32Array();
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
Object.defineProperty(Array, "valueOf", { get: f67, set: f68 });
FuzzerInjectionPoint(65);
function f76(a77) {
FuzzerInjectionPoint(66);
    let v78 = 256;
FuzzerInjectionPoint(67);
    v78--;
FuzzerInjectionPoint(68);
    Int32Array[11];
FuzzerInjectionPoint(69);
    Int32Array[11] = Int32Array;
FuzzerInjectionPoint(70);
    Int32Array[11] **= v78;
FuzzerInjectionPoint(71);
    return Array;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
f76();
FuzzerInjectionPoint(74);
new Int32Array();
FuzzerInjectionPoint(75);
-257;
FuzzerInjectionPoint(76);
new BigInt64Array();
FuzzerInjectionPoint(77);
const v89 = [-3];
FuzzerInjectionPoint(78);
try { v89.concat(v89); } catch (e) {}
FuzzerInjectionPoint(79);
15 + 15;
FuzzerInjectionPoint(80);
new Float32Array();
FuzzerInjectionPoint(81);
function f97(a98) {
FuzzerInjectionPoint(82);
    return a98;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
const v100 = { ...4096 };
FuzzerInjectionPoint(85);
v100.a = v100;
FuzzerInjectionPoint(86);
gc();
FuzzerInjectionPoint(87);
function f103() {
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
function f104() {
FuzzerInjectionPoint(90);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(91);
    Date.parse(-2.220446049250313e-16);
FuzzerInjectionPoint(92);
    f76();
FuzzerInjectionPoint(93);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(94);
    const v114 = [-1000000.0];
FuzzerInjectionPoint(95);
    let v116 = undefined;
FuzzerInjectionPoint(96);
    v116 ?? v116;
FuzzerInjectionPoint(97);
    ({ [2]: 268435456, 2: -4, ...v114, e: -4 })[2];
FuzzerInjectionPoint(98);
    v116 = -4;
FuzzerInjectionPoint(99);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(100);
    for (let v125 = 0; v125 < 5; v125++) {
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
}
FuzzerInjectionPoint(103);
16 - 16;
FuzzerInjectionPoint(104);
f104();
FuzzerInjectionPoint(105);
f104();
FuzzerInjectionPoint(106);
%OptimizeMaglevOnNextCall(f104);
FuzzerInjectionPoint(107);
f104();