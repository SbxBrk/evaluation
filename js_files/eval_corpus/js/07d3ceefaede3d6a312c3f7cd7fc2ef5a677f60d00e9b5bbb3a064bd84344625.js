
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(constructor, constructor, constructor).Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v10 = new ArrayBuffer(255, { maxByteLength: 1312 });
FuzzerInjectionPoint(3);
v10.resize();
FuzzerInjectionPoint(4);
const v13 = new Int32Array(v10);
FuzzerInjectionPoint(5);
class C14 {

}
FuzzerInjectionPoint(7);
try { C14.apply(39368, v13); } catch (e) {}
FuzzerInjectionPoint(8);
v4(v10, C14, C14, 255, ArrayBuffer).formatRangeToParts(9, 9);