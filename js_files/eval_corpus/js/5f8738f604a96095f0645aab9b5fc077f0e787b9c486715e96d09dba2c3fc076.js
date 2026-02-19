
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Infinity,3.0,508968.3342036675,-527.8928162211871,0.6278627367237689];
FuzzerInjectionPoint(2);
v2 ?? v2;
FuzzerInjectionPoint(3);
const v6 = new Uint16Array(1024);
FuzzerInjectionPoint(4);
let v7;
FuzzerInjectionPoint(5);
try { v7 = v6.join(v6); } catch (e) {}
FuzzerInjectionPoint(6);
v7.toWellFormed();
FuzzerInjectionPoint(7);
const v11 = Array(122);
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
const t0 = 4294967296;
FuzzerInjectionPoint(10);
t0(-375.2946249533462);
FuzzerInjectionPoint(11);
} catch (e) {}
FuzzerInjectionPoint(12);
v11.fill(v6);
FuzzerInjectionPoint(13);
const v14 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(14);
const v15 = { [v11]: v14 };
FuzzerInjectionPoint(15);
gc();
FuzzerInjectionPoint(16);