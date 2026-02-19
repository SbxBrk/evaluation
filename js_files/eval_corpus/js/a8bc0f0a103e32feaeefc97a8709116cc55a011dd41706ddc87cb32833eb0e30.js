
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(11);
FuzzerInjectionPoint(2);
try { new BigInt64Array(BigInt64Array, 129, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(3);
BigInt64Array.e = BigInt64Array;
FuzzerInjectionPoint(4);
const v6 = new BigInt64Array(129);
FuzzerInjectionPoint(5);
try { v6.toReversed(); } catch (e) {}
FuzzerInjectionPoint(6);
129 % 129;
FuzzerInjectionPoint(7);
new Uint32Array(129);
FuzzerInjectionPoint(8);
const v13 = -2;
FuzzerInjectionPoint(9);
const v14 = v13 | v13;
FuzzerInjectionPoint(10);
let v16;
FuzzerInjectionPoint(11);
try { v16 = new Float32Array(Float32Array, Float32Array, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(12);
new Float32Array(2);
FuzzerInjectionPoint(13);
new BigInt64Array(1411);
FuzzerInjectionPoint(14);
const v23 = new Float64Array(512);
FuzzerInjectionPoint(15);
v23[8] = v23;
FuzzerInjectionPoint(16);
const v25 = Float64Array?.constructor;
FuzzerInjectionPoint(17);
let v26;
FuzzerInjectionPoint(18);
try { v26 = new v25(Float32Array, Float32Array); } catch (e) {}
FuzzerInjectionPoint(19);
const v27 = new Float64Array(v16, BigInt64Array, v26);
FuzzerInjectionPoint(20);
const v28 = v27?.constructor;
FuzzerInjectionPoint(21);
v28.prototype;
FuzzerInjectionPoint(22);
let v30;
FuzzerInjectionPoint(23);
try { v30 = new v28(512, BigInt64Array, v23, Uint8Array, v14); } catch (e) {}
FuzzerInjectionPoint(24);
v30[3] = v30;
FuzzerInjectionPoint(25);
const v31 = {};
FuzzerInjectionPoint(26);
v31.e = v31;
FuzzerInjectionPoint(27);
v27.h = v31;
FuzzerInjectionPoint(28);