
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
undefined ?? undefined;
FuzzerInjectionPoint(2);
const v10 = {

    set h(a6) {
FuzzerInjectionPoint(4);
    },

    [-44937n](a8, a9) {
FuzzerInjectionPoint(6);
    },

    4294967296: undefined,

    [Date]: undefined,

};
FuzzerInjectionPoint(10);
try { v10.flatMap(); } catch (e) {}
FuzzerInjectionPoint(11);
const v13 = v10 ^ -3.0;
FuzzerInjectionPoint(12);
~v13;
FuzzerInjectionPoint(13);
new Uint32Array(1024);
FuzzerInjectionPoint(14);
12 >>> 12;
FuzzerInjectionPoint(15);
const v20 = new Float64Array(12);
FuzzerInjectionPoint(16);
v20.byteOffset;
FuzzerInjectionPoint(17);
const v24 = new Uint16Array(6);
FuzzerInjectionPoint(18);
new Uint32Array(512);
FuzzerInjectionPoint(19);
try { new Int16Array(Int16Array, v13, 12); } catch (e) {}
FuzzerInjectionPoint(20);
let v31 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(21);
v31 &= v31;
FuzzerInjectionPoint(22);
new Int8Array(255);
FuzzerInjectionPoint(23);
new Int16Array(12);
FuzzerInjectionPoint(24);
const v38 = new Uint8ClampedArray(721);
FuzzerInjectionPoint(25);
try { v38.slice(v38, 12); } catch (e) {}
FuzzerInjectionPoint(26);
const v42 = new Uint16Array(2338);
FuzzerInjectionPoint(27);
v42[1425] = v42;
FuzzerInjectionPoint(28);
const v44 = v24.buffer.transfer();
FuzzerInjectionPoint(29);
try { v44.slice(-3.0, 12); } catch (e) {}
FuzzerInjectionPoint(30);
for (let v48 = 0; v48 < 25; v48++) {
FuzzerInjectionPoint(31);
    Array["p" + v48] = v48;
FuzzerInjectionPoint(32);
}