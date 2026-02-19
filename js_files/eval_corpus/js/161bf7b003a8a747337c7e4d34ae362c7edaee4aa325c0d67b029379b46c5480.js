
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [-7250,268435441,-12,-65536,-7,-1598442336,550105666];
FuzzerInjectionPoint(4);
const v2 = [65535,17572,4,-11,-611260713,-65104,-1,2,1245788491,-4294967297];
FuzzerInjectionPoint(5);
const v3 = [-44833,-10,-4294967297,-1024,-14,-1648732214];
FuzzerInjectionPoint(6);
v3[5];
FuzzerInjectionPoint(7);
let v5;
FuzzerInjectionPoint(8);
try { v5 = v3.filter(v3); } catch (e) {}
FuzzerInjectionPoint(9);
v5 ?? v5;
FuzzerInjectionPoint(10);
const v7 = v5 ?? v5;
FuzzerInjectionPoint(11);
v7 ?? v7;
FuzzerInjectionPoint(12);
128 - 128;
FuzzerInjectionPoint(13);
const v12 = new Float32Array(128);
FuzzerInjectionPoint(14);
129 + 129;
FuzzerInjectionPoint(15);
const v16 = Int32Array?.constructor;
FuzzerInjectionPoint(16);
try { new v16(v1); } catch (e) {}
FuzzerInjectionPoint(17);
let v18;
FuzzerInjectionPoint(18);
try { v18 = new Int32Array(v3, v2, v12); } catch (e) {}
FuzzerInjectionPoint(19);
v18[3];
FuzzerInjectionPoint(20);
new Int32Array(129);
FuzzerInjectionPoint(21);
try { Uint16Array.from(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(22);
let v24;
FuzzerInjectionPoint(23);
try { v24 = new Uint16Array(Uint16Array, Int32Array, v12); } catch (e) {}
FuzzerInjectionPoint(24);
try { v24.set(1168); } catch (e) {}
FuzzerInjectionPoint(25);
try { v24.toString(); } catch (e) {}
FuzzerInjectionPoint(26);
const v27 = new Uint16Array(1168);
FuzzerInjectionPoint(27);
try { v27.slice(Float32Array, 1168); } catch (e) {}
FuzzerInjectionPoint(28);
BigInt64Array.name;
FuzzerInjectionPoint(29);
const v31 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(30);
try { v31.flat(); } catch (e) {}
FuzzerInjectionPoint(31);
v31[9] = v31;
FuzzerInjectionPoint(32);
gc.length = gc;
FuzzerInjectionPoint(33);
gc();
FuzzerInjectionPoint(34);