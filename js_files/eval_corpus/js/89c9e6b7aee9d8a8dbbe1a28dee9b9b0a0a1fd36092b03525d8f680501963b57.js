
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /d?/gi;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
class C2 extends C1 {

}
FuzzerInjectionPoint(6);
const v4 = ("c").blink(v0, v0, "c", C2, "c");
FuzzerInjectionPoint(7);
const v5 = {};
FuzzerInjectionPoint(8);
v5[Symbol.toStringTag] = v4;
FuzzerInjectionPoint(9);
function f8(a9) {
FuzzerInjectionPoint(10);
    return a9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f8.constructor;
FuzzerInjectionPoint(13);
try { v10(v5, v0, C2); } catch (e) {}