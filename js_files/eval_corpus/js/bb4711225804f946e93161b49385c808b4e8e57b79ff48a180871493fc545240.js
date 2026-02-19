
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = "-767161113" >> "-767161113";
FuzzerInjectionPoint(5);
t3[79] = Uint8ClampedArray;
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
try { Uint8Array.bind(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);
const v11 = new Uint8Array(2);
FuzzerInjectionPoint(11);
try { v11.toSorted(v11); } catch (e) {}
FuzzerInjectionPoint(12);
127 << 127;
FuzzerInjectionPoint(13);
new Uint8Array(127);
FuzzerInjectionPoint(14);
const v17 = new Map();
FuzzerInjectionPoint(15);
try { v17.has(Map); } catch (e) {}
FuzzerInjectionPoint(16);
let v20;
FuzzerInjectionPoint(17);
try {
FuzzerInjectionPoint(18);
const t0 = 878;
FuzzerInjectionPoint(19);
v20 = t0();
FuzzerInjectionPoint(20);
} catch (e) {}
FuzzerInjectionPoint(21);
v20 ?? v20;
FuzzerInjectionPoint(22);
v17[10000] = v17;
FuzzerInjectionPoint(23);