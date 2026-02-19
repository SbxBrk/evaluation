
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Int32Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

}
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f4(a5) {
FuzzerInjectionPoint(10);
    return a5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(C2, "value", { configurable: true, get: Int32Array, set: f4 });
FuzzerInjectionPoint(13);
const v6 = { __proto__: C2 };
FuzzerInjectionPoint(14);
v6[8] = v6;
FuzzerInjectionPoint(15);
class C7 extends f3 {

}
FuzzerInjectionPoint(17);
const v9 = ({}).constructor;
FuzzerInjectionPoint(18);
try { v9.defineProperties(C7, v6); } catch (e) {}