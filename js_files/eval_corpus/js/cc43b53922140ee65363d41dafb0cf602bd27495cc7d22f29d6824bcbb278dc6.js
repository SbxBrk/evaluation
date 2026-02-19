
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [1073741824,-2,536870888,-1024,-2,44295,-9,16,1073741824,1];
FuzzerInjectionPoint(2);
const v1 = [2026504829,0,-1,65535,-2,1073741824,7,64];
FuzzerInjectionPoint(3);
const v2 = [-497026342,-982213668,7250];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a5[4];
FuzzerInjectionPoint(6);
    const v9 = {

        h: a4,

        9: a4,

        toString(a8) {
FuzzerInjectionPoint(10);
            v0 = a4;
FuzzerInjectionPoint(11);
            return a8;
FuzzerInjectionPoint(12);
        },

        [a4]: a4,

        d: a4,

        a: a4,

        g: v1,

        [v0]: a5,

    };
FuzzerInjectionPoint(19);
    return v9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f3(v2, v0); } catch (e) {}
FuzzerInjectionPoint(22);
const v11 = f3(v2, v1);
FuzzerInjectionPoint(23);
const v12 = v11[9];
FuzzerInjectionPoint(24);
f3(v2, v2);
FuzzerInjectionPoint(25);
const v14 = f3(v2, v0);
FuzzerInjectionPoint(26);
v14[9];
FuzzerInjectionPoint(27);
const v16 = [v14];
FuzzerInjectionPoint(28);
const v17 = [f3,v16];
FuzzerInjectionPoint(29);
[v1,v16,v11];
FuzzerInjectionPoint(30);
Float32Array.name = Float32Array;
FuzzerInjectionPoint(31);
new Float32Array(1894);
FuzzerInjectionPoint(32);
Uint32Array.prototype;
FuzzerInjectionPoint(33);
new Uint32Array(8);
FuzzerInjectionPoint(34);
const v29 = new Uint8Array(127);
FuzzerInjectionPoint(35);
let v30 = 3008;
FuzzerInjectionPoint(36);
v30 >> v30;
FuzzerInjectionPoint(37);
const v32 = v30--;
FuzzerInjectionPoint(38);
Int8Array.prototype = Int8Array;
FuzzerInjectionPoint(39);
const v34 = new Int8Array(v30);
FuzzerInjectionPoint(40);
let v35 = v34[2594];
FuzzerInjectionPoint(41);
v35--;
FuzzerInjectionPoint(42);
let v37 = 3;
FuzzerInjectionPoint(43);
try { new Float64Array(v35, v32, v32); } catch (e) {}
FuzzerInjectionPoint(44);
let v40;
FuzzerInjectionPoint(45);
try { v40 = new Float64Array(v30, v30, v29); } catch (e) {}
FuzzerInjectionPoint(46);
const v41 = v40?.constructor;
FuzzerInjectionPoint(47);
try { new v41(Float64Array, Int8Array); } catch (e) {}
FuzzerInjectionPoint(48);
const v43 = new Float64Array(v37);
FuzzerInjectionPoint(49);
v43[2] = v43;
FuzzerInjectionPoint(50);
try { v12.join(Float64Array); } catch (e) {}
FuzzerInjectionPoint(51);
const v45 = [Float64Array,v34];
FuzzerInjectionPoint(52);
const v46 = [Int8Array];
FuzzerInjectionPoint(53);
let v47;
FuzzerInjectionPoint(54);
try { v47 = v46.unshift(v45); } catch (e) {}
FuzzerInjectionPoint(55);
v47--;
FuzzerInjectionPoint(56);
const v49 = [v46,v46,v29,v46];
FuzzerInjectionPoint(57);
function f50(a51, a52, a53, a54) {
FuzzerInjectionPoint(58);
    a51[1];
FuzzerInjectionPoint(59);
    a52[1] = a52;
FuzzerInjectionPoint(60);
    a53++;
FuzzerInjectionPoint(61);
    const v57 = -a54;
FuzzerInjectionPoint(62);
    let v58;
FuzzerInjectionPoint(63);
    try { v58 = a52.every(v0); } catch (e) {}
FuzzerInjectionPoint(64);
    v58 ?? v58;
FuzzerInjectionPoint(65);
    a53 % a53;
FuzzerInjectionPoint(66);
    a54 >>> a54;
FuzzerInjectionPoint(67);
    const v96 = {

        [a52]: a52,

        set b(a63) {
FuzzerInjectionPoint(70);
            [649569114,28135,1000,-128,-1];
FuzzerInjectionPoint(71);
            class C65 {

                static {
FuzzerInjectionPoint(73);
                    try { this(); } catch (e) {}
FuzzerInjectionPoint(74);
                }

            }
FuzzerInjectionPoint(76);
            a63 = a51;
FuzzerInjectionPoint(77);
            C65["getFloat64"](a53, a51, v57);
FuzzerInjectionPoint(78);
            v37 *= v37;
FuzzerInjectionPoint(79);
            const v70 = this[5];
FuzzerInjectionPoint(80);
            let v71 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "i64", "f32", "f32", "f64", "i32", "i64"]});
FuzzerInjectionPoint(81);
            const v75 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x19,

                0x03, 0x60, 0x09, 0x7D, 0x7C, 0x7F, 0x7E, 0x7D, 0x7F, 0x7F,

                0x7F, 0x7C, 0x00, 0x60, 0x00, 0x00, 0x60, 0x06, 0x7F, 0x7C,

                0x7C, 0x7C, 0x7D, 0x7F, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01,

                0x00, 0x05, 0x01, 0x00, 0x0D, 0x07, 0x03, 0x00, 0x00, 0x00,

                0x01, 0x00, 0x02, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09,

                0x01, 0x00, 0x0A, 0x01, 0x00,

            ])));
FuzzerInjectionPoint(90);
            v75.exports;
FuzzerInjectionPoint(91);
            let v77;
FuzzerInjectionPoint(92);
            try { v77 = v70.delete(v37, v70, v49, v70); } catch (e) {}
FuzzerInjectionPoint(93);
            [Float64Array,v77,this];
FuzzerInjectionPoint(94);
            const v80 = [v70,v30,Int8Array,[v70,v77,a63,this,v46],this];
FuzzerInjectionPoint(95);
            Symbol.toPrimitive;
FuzzerInjectionPoint(96);
            function F83(a85, a86) {
FuzzerInjectionPoint(97);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(98);
                this.g = a85;
FuzzerInjectionPoint(99);
            }
FuzzerInjectionPoint(100);
            a52[v80];
FuzzerInjectionPoint(101);
        },

        d: Float64Array,

        toString(a89, a90) {
FuzzerInjectionPoint(104);
        },

        p(a92, a93) {
FuzzerInjectionPoint(106);
            let v94 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(107);
        },

        8: v29,

        __proto__: a51,

        get b() {
FuzzerInjectionPoint(111);
            return this;
FuzzerInjectionPoint(112);
        },

        ...v45,

        e: v34,

        [Uint8Array]: Float64Array,

    };
FuzzerInjectionPoint(117);
    return v96;
FuzzerInjectionPoint(118);
}
FuzzerInjectionPoint(119);
f50(v45, v45, v37, v37);
FuzzerInjectionPoint(120);
class C98 {

}
FuzzerInjectionPoint(122);
let v100 = 0;
FuzzerInjectionPoint(123);
v100++;
FuzzerInjectionPoint(124);
~5;
FuzzerInjectionPoint(125);
const v105 = f50(v49, v46, 127, 127)?.__lookupGetter__;
FuzzerInjectionPoint(126);
try { new v105(v37); } catch (e) {}
FuzzerInjectionPoint(127);
class C108 {

}
FuzzerInjectionPoint(129);
C108.b = C108;
FuzzerInjectionPoint(130);
class C109 extends C108 {

    reverse(a111, a112) {
FuzzerInjectionPoint(132);
    }

    set f(a114) {
FuzzerInjectionPoint(134);
    }

}
FuzzerInjectionPoint(136);
Math.expm1();
FuzzerInjectionPoint(137);
const t142 = "trimRight";
FuzzerInjectionPoint(138);
t142[v30] = Int32Array;
FuzzerInjectionPoint(139);
1000000.0 == 1000000.0;
FuzzerInjectionPoint(140);
const v120 = 1000000.0 >>> 1000000.0;
FuzzerInjectionPoint(141);
v120 >> v120;
FuzzerInjectionPoint(142);
try { BigInt64Array(Float32Array, v0, v17); } catch (e) {}
FuzzerInjectionPoint(143);
new BigInt64Array(2147483648);
FuzzerInjectionPoint(144);
const v125 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(145);
function f126() {
FuzzerInjectionPoint(146);
    const v128 = -(-663532.7850352083);
FuzzerInjectionPoint(147);
    v128 << v128;
FuzzerInjectionPoint(148);
    -(~v128);
FuzzerInjectionPoint(149);
    const v139 = {

        3735770665: -663532.7850352083,

        setUTCSeconds(a133, a134, a135, a136) {
FuzzerInjectionPoint(152);
            v125.splice(v128);
FuzzerInjectionPoint(153);
            return a136;
FuzzerInjectionPoint(154);
        },

        get a() {
FuzzerInjectionPoint(156);
            return v128;
FuzzerInjectionPoint(157);
        },

    };
FuzzerInjectionPoint(159);
    v139[3735770665] = v139;
FuzzerInjectionPoint(160);
    return v125;
FuzzerInjectionPoint(161);
}
FuzzerInjectionPoint(162);
f126();
FuzzerInjectionPoint(163);
f126();
FuzzerInjectionPoint(164);
%OptimizeFunctionOnNextCall(f126);
FuzzerInjectionPoint(165);
f126();