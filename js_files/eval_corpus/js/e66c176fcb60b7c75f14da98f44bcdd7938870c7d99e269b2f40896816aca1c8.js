
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(2);
const v4 = 128 >>> 128;
FuzzerInjectionPoint(3);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(4);
const v5 = Uint8ClampedArray?.forEach;
FuzzerInjectionPoint(5);
try { v5(v2); } catch (e) {}
FuzzerInjectionPoint(6);
const v7 = new Uint8ClampedArray(128);
FuzzerInjectionPoint(7);
try { BigInt64Array(1, v4, v7); } catch (e) {}
FuzzerInjectionPoint(8);
const v11 = BigInt64Array?.constructor;
FuzzerInjectionPoint(9);
let v12;
FuzzerInjectionPoint(10);
try { v12 = v11(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(11);
const v13 = new BigInt64Array(64);
FuzzerInjectionPoint(12);
try { v13.slice(v13, v11); } catch (e) {}
FuzzerInjectionPoint(13);
const v15 = /[\ud808\udf45*]/vsgy;
FuzzerInjectionPoint(14);
v15.dotAll = v15;
FuzzerInjectionPoint(15);
/y(?:ab)/udiy;
FuzzerInjectionPoint(16);
try { Int8Array.reduce(v12); } catch (e) {}
FuzzerInjectionPoint(17);