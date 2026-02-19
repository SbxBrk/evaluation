
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;
FuzzerInjectionPoint(2);
new Float64Array(v0);
FuzzerInjectionPoint(3);
new BigUint64Array(128);
FuzzerInjectionPoint(4);
let v6 = 459;
FuzzerInjectionPoint(5);
v0 <<= 6232;
FuzzerInjectionPoint(6);
const v11 = new BigUint64Array(v6);
FuzzerInjectionPoint(7);
try { Array.from(v11); } catch (e) {}
FuzzerInjectionPoint(8);
const v15 = new Array(8);
FuzzerInjectionPoint(9);
let v17 = 9007199254740992;
FuzzerInjectionPoint(10);
!556.780688851456;
FuzzerInjectionPoint(11);
Math.abs(v6++);
FuzzerInjectionPoint(12);
++v17;
FuzzerInjectionPoint(13);
try { v15.findIndex(v15); } catch (e) {}
FuzzerInjectionPoint(14);
class C27 {

}
FuzzerInjectionPoint(16);
C27.name = C27;
FuzzerInjectionPoint(17);
const v28 = C27.__proto__;
FuzzerInjectionPoint(18);
v28.d = v28;
FuzzerInjectionPoint(19);
v28();
FuzzerInjectionPoint(20);
new Map();
FuzzerInjectionPoint(21);
const t20 = "-9223372036854775807";
FuzzerInjectionPoint(22);
t20[v11] = v0;
FuzzerInjectionPoint(23);
try { C27.keyFor(8, v0, Array, v0); } catch (e) {}
FuzzerInjectionPoint(24);
gc({ execution: "async", type: "minor" });