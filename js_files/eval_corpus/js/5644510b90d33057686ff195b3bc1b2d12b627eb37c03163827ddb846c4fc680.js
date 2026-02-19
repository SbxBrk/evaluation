
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(128);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
v2.valueOf = f3;
FuzzerInjectionPoint(5);
new Int32Array(2);
FuzzerInjectionPoint(6);
3 | 3;
FuzzerInjectionPoint(7);
Uint8ClampedArray.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(8);
Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(9);
const v12 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(10);
const v13 = v12[1];
FuzzerInjectionPoint(11);
v13 + v13;
FuzzerInjectionPoint(12);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(13);
class C18 {

}
FuzzerInjectionPoint(15);
const v20 = C18.prototype.__defineGetter__;
FuzzerInjectionPoint(16);
try { new v20(Uint8ClampedArray, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(17);
class C22 extends C18 {

}
FuzzerInjectionPoint(19);
function f23(a24, a25) {
FuzzerInjectionPoint(20);
    const v26 = { e: C22 };
FuzzerInjectionPoint(21);
    const v27 = v26.e;
FuzzerInjectionPoint(22);
    try { v27.apply(16, a24); } catch (e) {}
FuzzerInjectionPoint(23);
    const v29 = new v27();
FuzzerInjectionPoint(24);
    const t23 = v29.constructor;
FuzzerInjectionPoint(25);
    const v31 = new t23();
FuzzerInjectionPoint(26);
    const t25 = v31.constructor;
FuzzerInjectionPoint(27);
    new t25();
FuzzerInjectionPoint(28);
    const v35 = (v26 ?? v26)?.e;
FuzzerInjectionPoint(29);
    try { new v35(); } catch (e) {}
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
try { f23(); } catch (e) {}
FuzzerInjectionPoint(32);
f23();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(34);
f23();