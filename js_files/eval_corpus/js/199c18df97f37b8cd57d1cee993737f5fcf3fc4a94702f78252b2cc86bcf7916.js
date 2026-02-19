
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = new C3();
FuzzerInjectionPoint(4);
Uint16Array.g = Uint16Array;
FuzzerInjectionPoint(5);
const v13 = C3.__proto__;
FuzzerInjectionPoint(6);
v13.e = v13;
FuzzerInjectionPoint(7);
const v19 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(8);
1 | 1;
FuzzerInjectionPoint(9);
v19.constructor;
FuzzerInjectionPoint(10);
v4.constructor;
FuzzerInjectionPoint(11);
const v24 = %WasmStruct();
FuzzerInjectionPoint(12);
1000000000.0 << 1000000000.0;
FuzzerInjectionPoint(13);
({}).__lookupSetter__(Uint16Array);