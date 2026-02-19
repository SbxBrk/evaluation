
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0,v0];
FuzzerInjectionPoint(3);
const v2 = [v1,v0,v1,v1];
FuzzerInjectionPoint(4);
const v3 = [v0,v1,v0,v2,v1];
FuzzerInjectionPoint(5);
try { v3.slice(v3, v2); } catch (e) {}
FuzzerInjectionPoint(6);
let v5 = -2.2250738585072014e-308;
FuzzerInjectionPoint(7);
v5--;
FuzzerInjectionPoint(8);
476655.14939043554 + 476655.14939043554;
FuzzerInjectionPoint(9);
127 % 127;
FuzzerInjectionPoint(10);
let v13;
FuzzerInjectionPoint(11);
try { v13 = new Float32Array(v2, -1000000000.0, 127); } catch (e) {}
FuzzerInjectionPoint(12);
v13[1];
FuzzerInjectionPoint(13);
new Float32Array(127);
FuzzerInjectionPoint(14);
2565 / 2565;
FuzzerInjectionPoint(15);
new Float64Array(2565);
FuzzerInjectionPoint(16);
let v22;
FuzzerInjectionPoint(17);
try { v22 = Uint32Array.from(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(18);
new Uint32Array(3572);
FuzzerInjectionPoint(19);
let v25;
FuzzerInjectionPoint(20);
try { v25 = ("undefined").fontcolor("undefined", "undefined", "undefined", "undefined", "undefined"); } catch (e) {}
FuzzerInjectionPoint(21);
try { v25.lastIndexOf(v25); } catch (e) {}
FuzzerInjectionPoint(22);
let v27;
FuzzerInjectionPoint(23);
try { v27 = Uint32Array.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(24);
v27 ?? v27;
FuzzerInjectionPoint(25);
let v30 = 268435456 >> 268435456;
FuzzerInjectionPoint(26);
v30++;
FuzzerInjectionPoint(27);
const v32 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(28);
try { v32.toString(); } catch (e) {}
FuzzerInjectionPoint(29);
v22[1];
FuzzerInjectionPoint(30);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(31);
    try { a38.every(a38); } catch (e) {}
FuzzerInjectionPoint(32);
    const v41 = a39++;
FuzzerInjectionPoint(33);
    const v42 = { ...v41, 2: a39 };
FuzzerInjectionPoint(34);
    v42[18] = v42;
FuzzerInjectionPoint(35);
    v42[1];
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f36.e = f36;
FuzzerInjectionPoint(38);
f36(f36(v32, v32, -4), f36, 268435456);
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(40);
f36();
FuzzerInjectionPoint(41);