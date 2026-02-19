
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();

185 * 185;

const v7 = {};
FuzzerInjectionPoint(4);
v7.e = v7;

new Proxy(Uint8ClampedArray, v7);
FuzzerInjectionPoint(6);
Float64Array.buffer;
FuzzerInjectionPoint(7);
Float64Array.byteOffset;
FuzzerInjectionPoint(8);
const v13 = new Uint32Array();
FuzzerInjectionPoint(9);
const v16 = Uint16Array.length;

function f17() {

}

function f18() {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f17.forEach(f18); } catch (e) {}

BigUint64Array.b = BigUint64Array;
FuzzerInjectionPoint(16);
const v22 = new BigUint64Array(8);
FuzzerInjectionPoint(17);
10 & 10;

new BigInt64Array(v22, Float64Array, Uint16Array);
FuzzerInjectionPoint(19);
new BigInt64Array(10);

function f31(a32) {
FuzzerInjectionPoint(21);
    a32 + a32;
FuzzerInjectionPoint(22);
    const v34 = { [51579]: 51579 };
FuzzerInjectionPoint(23);
    function f35() {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    Math.asin(f35);
FuzzerInjectionPoint(26);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(27);
    const v47 = {

        m(a41, a42, a43) {
FuzzerInjectionPoint(29);
            Array(62);
FuzzerInjectionPoint(30);
        },

    };

    v47.m();

    return v34;

}
FuzzerInjectionPoint(35);
class C49 {

}
FuzzerInjectionPoint(37);
[];

f31(51579);
FuzzerInjectionPoint(39);
f31();
FuzzerInjectionPoint(40);
const v53 = [-2.0];
FuzzerInjectionPoint(41);
v53.forEach;
FuzzerInjectionPoint(42);
let v55 = 9;
FuzzerInjectionPoint(43);
new Float64Array(v55);
FuzzerInjectionPoint(44);
~2147483649;
FuzzerInjectionPoint(45);
v55 <<= 6232;

const v66 = new BigUint64Array(459);

const v68 = Array.from(v66);

try { v68.getUTCMilliseconds(); } catch (e) {}

v53 ?? 128;

2147483647 >> 2147483647;
FuzzerInjectionPoint(51);
128 >> 128;
FuzzerInjectionPoint(52);
eval.call(10);
FuzzerInjectionPoint(53);
eval("");

("Ea0").localeCompare(v13);

class C84 {

}
FuzzerInjectionPoint(57);
C84.prototype;
FuzzerInjectionPoint(58);
const t56 = C84.__proto__;

t56(v16, Float64Array);
FuzzerInjectionPoint(60);
try { C84.keyFor(8); } catch (e) {}

try { ("async").trim(); } catch (e) {}
FuzzerInjectionPoint(62);
gc({ type: "minor" });