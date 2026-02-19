
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(0);
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
v3.b = v3;
FuzzerInjectionPoint(6);
let v11;
FuzzerInjectionPoint(7);
try { v11 = eval.apply(eval, 0); } catch (e) {}
FuzzerInjectionPoint(8);
const v12 = eval(v3);
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    v2.sort(eval);
FuzzerInjectionPoint(11);
} catch(e15) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v11 *= v12;
FuzzerInjectionPoint(14);
-115;
FuzzerInjectionPoint(15);
const v18 = new BigUint64Array();
FuzzerInjectionPoint(16);
try { new Int8Array(257, v2, v18); } catch (e) {}
FuzzerInjectionPoint(17);
const v22 = new Int8Array(257);
FuzzerInjectionPoint(18);
v22[41] = v22;
FuzzerInjectionPoint(19);
new Uint16Array(3);
FuzzerInjectionPoint(20);
let v26;
FuzzerInjectionPoint(21);
try { v26 = v18.reverse(); } catch (e) {}
FuzzerInjectionPoint(22);
v26[78];
FuzzerInjectionPoint(23);
const v28 = %WasmArray();
FuzzerInjectionPoint(24);
v2[268435439] **= 3;
FuzzerInjectionPoint(25);
("toGMTString").normalize();
FuzzerInjectionPoint(26);
const v36 = new Float32Array();
FuzzerInjectionPoint(27);
v36.toSorted();
FuzzerInjectionPoint(28);