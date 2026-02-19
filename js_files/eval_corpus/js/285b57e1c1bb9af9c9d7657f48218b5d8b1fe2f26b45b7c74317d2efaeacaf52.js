
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = 1893772524;
FuzzerInjectionPoint(2);
t0.g = Function = 0;
FuzzerInjectionPoint(3);
Function.c &&= Function;
FuzzerInjectionPoint(4);
let v6;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
const t0 = 0;
FuzzerInjectionPoint(7);
v6 = t0(0, 1893772524, Function, 1281337352);
FuzzerInjectionPoint(8);
} catch (e) {}
FuzzerInjectionPoint(9);
new Float32Array(0);
FuzzerInjectionPoint(10);
const v10 = new BigUint64Array(34);
FuzzerInjectionPoint(11);
const v12 = 7 - 7;
FuzzerInjectionPoint(12);
try { new Uint8ClampedArray(v10, 0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(13);
v6 /= v12;
FuzzerInjectionPoint(14);
Reflect.construct(BigUint64Array, [Reflect], Float32Array);
FuzzerInjectionPoint(15);
%VerifyType(1281337352);
FuzzerInjectionPoint(16);
const v18 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(17);
v18[6];
FuzzerInjectionPoint(18);
function F20(a22) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
class C23 extends F20 {

}
FuzzerInjectionPoint(23);
try { new C23(); } catch (e) {}
FuzzerInjectionPoint(24);
const v26 = new Float32Array();
FuzzerInjectionPoint(25);
v26.BYTES_PER_ELEMENT = v26;
FuzzerInjectionPoint(26);
const v29 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(27);
new Float32Array(F20, ...v29, 4096, C23, ...v26);
FuzzerInjectionPoint(28);
let v31 = -36123;
FuzzerInjectionPoint(29);
v31++;
FuzzerInjectionPoint(30);
v31 ??= 4096;