
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v3 = new Proxy(v0, v1);
FuzzerInjectionPoint(4);
v3.pop(v1, v1, v1, v3);
FuzzerInjectionPoint(5);
v3.pop();
FuzzerInjectionPoint(6);
const v8 = ({}).constructor.freeze(v3);
FuzzerInjectionPoint(7);
v8[1] = v8;
FuzzerInjectionPoint(8);
const v11 = d8.serializer.serialize();
FuzzerInjectionPoint(9);
v11.transferToFixedLength();
FuzzerInjectionPoint(10);
try { v11.transfer(); } catch (e) {}
FuzzerInjectionPoint(11);