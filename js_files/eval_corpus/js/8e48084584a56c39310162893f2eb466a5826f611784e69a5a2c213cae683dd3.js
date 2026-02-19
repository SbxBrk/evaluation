
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array(2671);
FuzzerInjectionPoint(2);
-1000.0 - -1000.0;
FuzzerInjectionPoint(3);
const v7 = [574,v4];
FuzzerInjectionPoint(4);
const v9 = { __proto__: WeakMap };
FuzzerInjectionPoint(5);
const v10 = v9.constructor;
FuzzerInjectionPoint(6);
try { v10(v7); } catch (e) {}
FuzzerInjectionPoint(7);
const v13 = constructor();
FuzzerInjectionPoint(8);
try { v13.decodeURI(v9); } catch (e) {}
FuzzerInjectionPoint(9);