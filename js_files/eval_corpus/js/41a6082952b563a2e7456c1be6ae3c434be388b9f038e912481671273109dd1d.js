
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = 132 & 132;
FuzzerInjectionPoint(2);
let v6 = new WebAssembly.Memory({ initial: 2, maximum: 54873, address: 'i32' });
FuzzerInjectionPoint(3);
Array[536870888] = 16;
FuzzerInjectionPoint(4);
Array.valueOf = Array;
FuzzerInjectionPoint(5);
Array[502] = 1360795770;
FuzzerInjectionPoint(6);
const v8 = Array["from"](-4294967295, Array);
FuzzerInjectionPoint(7);
const v9 = new Array(132);
FuzzerInjectionPoint(8);
let v10 = -89659.64578506607;
FuzzerInjectionPoint(9);
v10--;
FuzzerInjectionPoint(10);
const v15 = new Float32Array(91);
FuzzerInjectionPoint(11);
const v18 = new Int8Array(155);
FuzzerInjectionPoint(12);
let v19;
FuzzerInjectionPoint(13);
try { v19 = v18.includes(v15); } catch (e) {}
FuzzerInjectionPoint(14);
198 + 198;
FuzzerInjectionPoint(15);
new BigUint64Array(198);
FuzzerInjectionPoint(16);
const v26 = Int32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(17);
Int32Array.length = Int32Array;
FuzzerInjectionPoint(18);
delete v8?.d << Int8Array;
FuzzerInjectionPoint(19);
const v29 = Array(1360795770);
FuzzerInjectionPoint(20);
%PrepareFunctionForOptimization(Array);
FuzzerInjectionPoint(21);
Array(1360795770);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(Array);
FuzzerInjectionPoint(23);
Array(1360795770);
FuzzerInjectionPoint(24);
for (const v33 of v9) {
FuzzerInjectionPoint(25);
    v15.valueOf = v33;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
function f34() {
FuzzerInjectionPoint(28);
    try { new v26(v29, v19, v6); } catch (e) {}
FuzzerInjectionPoint(29);
    return arguments;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f34(BigUint64Array, 1.7976931348623157e+308, v5);
FuzzerInjectionPoint(32);
268435456n ^ 268435456n;
FuzzerInjectionPoint(33);
268435456n << 268435456n;
FuzzerInjectionPoint(34);
class C42 {

}
FuzzerInjectionPoint(36);
try { C42.bind(5.0); } catch (e) {}
FuzzerInjectionPoint(37);
new C42();
FuzzerInjectionPoint(38);
new Int32Array();