
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
new Int16Array(127);
FuzzerInjectionPoint(4);
function F9(a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C12 extends F9 {

}
FuzzerInjectionPoint(9);
try { C12(); } catch (e) {}
FuzzerInjectionPoint(10);
const v15 = new Float32Array();
FuzzerInjectionPoint(11);
try { Uint8ClampedArray.from(); } catch (e) {}
FuzzerInjectionPoint(12);
const v19 = new Uint8ClampedArray();
FuzzerInjectionPoint(13);
new Float32Array(F9, ...v19, 4096, C12, ...v15);
FuzzerInjectionPoint(14);
let v21 = -36123;
FuzzerInjectionPoint(15);
v21 ??= 4096;