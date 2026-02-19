
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function F9(a11) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(12);
const v16 = new Float32Array(F9, ...v15, 4096);
FuzzerInjectionPoint(13);
new F3(v1, C0, C0, v2);
FuzzerInjectionPoint(14);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    this.propertyIsEnumerable(F3, v16);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
("nsf").search("nsf");