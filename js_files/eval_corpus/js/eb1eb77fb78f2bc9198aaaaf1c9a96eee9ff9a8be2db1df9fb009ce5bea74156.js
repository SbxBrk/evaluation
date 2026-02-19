
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    gc({});
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet[Symbol.iterator] = f1;
FuzzerInjectionPoint(5);
const v11 = Float32Array.constructor;
FuzzerInjectionPoint(6);
try { v11(Float32Array); } catch (e) {}
FuzzerInjectionPoint(7);
const v13 = new Float32Array(0);
FuzzerInjectionPoint(8);
v13[0] = v13;
FuzzerInjectionPoint(9);
new Uint16Array(3873);
FuzzerInjectionPoint(10);
try { new Uint8ClampedArray(WeakSet, 0, WeakSet); } catch (e) {}
FuzzerInjectionPoint(11);
class C19 {

}
FuzzerInjectionPoint(13);
class C20 {

}
FuzzerInjectionPoint(15);
class C21 extends C20 {

}
FuzzerInjectionPoint(17);
const v22 = new C21();
FuzzerInjectionPoint(18);
v22[1189984680] = v22;