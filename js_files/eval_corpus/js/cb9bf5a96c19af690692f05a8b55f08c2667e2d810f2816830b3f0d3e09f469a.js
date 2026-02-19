
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = [1000.0];
FuzzerInjectionPoint(4);
Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(5);
new Uint8ClampedArray(536870889);
FuzzerInjectionPoint(6);
Int8Array.b = Int8Array;
FuzzerInjectionPoint(7);
try { ("name").big(); } catch (e) {}
FuzzerInjectionPoint(8);
"name" || "name";
FuzzerInjectionPoint(9);
class C10 {

    static b;

}
FuzzerInjectionPoint(12);
C10.name = C10;
FuzzerInjectionPoint(13);
C10.length = C10;
FuzzerInjectionPoint(14);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(15);
    return a12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
for (let i16 = 0; 6 | 6, i16 < 6; i16++) {
FuzzerInjectionPoint(18);
    Uint8ClampedArray[6] = v2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C23 extends f0 {

    static ["name"] = C10;

}