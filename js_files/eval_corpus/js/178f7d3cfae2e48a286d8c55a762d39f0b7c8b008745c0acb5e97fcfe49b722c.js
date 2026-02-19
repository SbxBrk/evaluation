
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
class C3 {

}
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    return Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(C3, Symbol.toPrimitive, { enumerable: true, get: f4 });
FuzzerInjectionPoint(12);
const v8 = new Date();
FuzzerInjectionPoint(13);
try { v8.setUTCMinutes(v8, C1, C3); } catch (e) {}