
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array();
FuzzerInjectionPoint(2);
let v6 = 1281337352;
FuzzerInjectionPoint(3);
Function = 0;
FuzzerInjectionPoint(4);
const t2 = 0;
FuzzerInjectionPoint(5);
t2.c &&= 0;
FuzzerInjectionPoint(6);
new Uint8ClampedArray(BigUint64Array);
FuzzerInjectionPoint(7);
%VerifyType(v6 /= 7);
FuzzerInjectionPoint(8);
(7)[6];
FuzzerInjectionPoint(9);
function F18(a20) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C21 extends F18 {

}
FuzzerInjectionPoint(14);
try { C21(); } catch (e) {}
FuzzerInjectionPoint(15);
const v24 = new Float32Array();
FuzzerInjectionPoint(16);
const v27 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(17);
new Float32Array(F18, ...v27, 4096, C21, ...v24);