
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1752891130,-4294967296,-43088];
FuzzerInjectionPoint(2);
[34643,268435439,0,9223372036854775807,268435441,798211105,268435439];
FuzzerInjectionPoint(3);
const v2 = [-8,-111985337,10,34700541,-1333755952,664311186,4,14,3,-4294967297];
FuzzerInjectionPoint(4);
const v5 = new Float32Array(15);
FuzzerInjectionPoint(5);
v5.c = v5;
FuzzerInjectionPoint(6);
new Int16Array(0);
FuzzerInjectionPoint(7);
let v9 = 1299;
FuzzerInjectionPoint(8);
v9--;
FuzzerInjectionPoint(9);
new Float64Array(v9);
FuzzerInjectionPoint(10);
new Set();
FuzzerInjectionPoint(11);
let v15 = 1281337352;
FuzzerInjectionPoint(12);
v15 / v15;
FuzzerInjectionPoint(13);
const t11 = 1893772524;
FuzzerInjectionPoint(14);
t11.g = Function = 0;
FuzzerInjectionPoint(15);
v15 ?? v15;
FuzzerInjectionPoint(16);
const v26 = 7 - 7;
FuzzerInjectionPoint(17);
v26 <= v26;
FuzzerInjectionPoint(18);
try { new Uint8ClampedArray(BigUint64Array, 0, v15); } catch (e) {}
FuzzerInjectionPoint(19);
v15 /= v26;
FuzzerInjectionPoint(20);
const v31 = [Reflect];
FuzzerInjectionPoint(21);
try { v31.some(v9); } catch (e) {}
FuzzerInjectionPoint(22);
const v34 = Reflect.construct(BigUint64Array, v31, Float32Array)?.copyWithin;
FuzzerInjectionPoint(23);
try { new v34(v15, 1893772524); } catch (e) {}
FuzzerInjectionPoint(24);
const v36 = %WasmArray();
FuzzerInjectionPoint(25);
for (let v37 = 0; v37 < 32; v37++) {
FuzzerInjectionPoint(26);
    v2["p" + v37] = v37;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
%VerifyType(v15);
FuzzerInjectionPoint(29);
const v40 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(30);
v40[6];
FuzzerInjectionPoint(31);
function F42(a44) {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
    const v45 = this?.constructor;
FuzzerInjectionPoint(34);
    try { new v45(); } catch (e) {}
FuzzerInjectionPoint(35);
    a44 ?? a44;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
class C48 extends F42 {

}
FuzzerInjectionPoint(39);
let v49;
FuzzerInjectionPoint(40);
try { v49 = new C48(); } catch (e) {}
FuzzerInjectionPoint(41);
const v50 = v49?.constructor;
FuzzerInjectionPoint(42);
try { new v50(); } catch (e) {}
FuzzerInjectionPoint(43);
const v53 = new Float32Array();
FuzzerInjectionPoint(44);
v53.BYTES_PER_ELEMENT = v53;
FuzzerInjectionPoint(45);
4096 >> 4096;
FuzzerInjectionPoint(46);
487460425 >>> 487460425;
FuzzerInjectionPoint(47);
const v64 = new SharedArrayBuffer(3879, { maxByteLength: 3879 });
FuzzerInjectionPoint(48);
v64.byteLength = v64;
FuzzerInjectionPoint(49);
const v66 = new Uint8ClampedArray(v64);
FuzzerInjectionPoint(50);
v66[1626];
FuzzerInjectionPoint(51);
const v69 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(52);
new Float32Array(F42, ...v69, 4096, C48, ...v53);
FuzzerInjectionPoint(53);
let v71 = -36123;
FuzzerInjectionPoint(54);
-v71;
FuzzerInjectionPoint(55);
-(v71++);
FuzzerInjectionPoint(56);
v71 ??= 4096;