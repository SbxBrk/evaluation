
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array(12);
FuzzerInjectionPoint(2);
new Float64Array(2248);
FuzzerInjectionPoint(3);
let v6 = 10;
FuzzerInjectionPoint(4);
v6++;
FuzzerInjectionPoint(5);
const v9 = new Float32Array(v6);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return Float64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f10.prototype = f10;
FuzzerInjectionPoint(10);
let v13;
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
const t0 = 0;
FuzzerInjectionPoint(13);
v13 = t0(0);
FuzzerInjectionPoint(14);
} catch (e) {}
FuzzerInjectionPoint(15);
v13 ?? v13;
FuzzerInjectionPoint(16);
const v15 = new Float32Array(0);
FuzzerInjectionPoint(17);
try { v15.findLast(v9); } catch (e) {}
FuzzerInjectionPoint(18);
const v17 = v15.buffer;
FuzzerInjectionPoint(19);
for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function F19(a21) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
try { Uint8ClampedArray(F19, v17, Float32Array); } catch (e) {}
FuzzerInjectionPoint(25);
const v25 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(26);
const v26 = new Float32Array(F19, ...v25, 4096);
FuzzerInjectionPoint(27);
const v27 = v26?.__lookupSetter__;
FuzzerInjectionPoint(28);
try { new v27(v26); } catch (e) {}
FuzzerInjectionPoint(29);