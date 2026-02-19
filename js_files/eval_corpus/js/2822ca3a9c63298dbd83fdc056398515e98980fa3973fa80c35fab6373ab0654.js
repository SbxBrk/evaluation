
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = /[\ca]?/udsgy;
FuzzerInjectionPoint(4);
class C2 extends C0 {

}
FuzzerInjectionPoint(6);
const v4 = ("c").blink("c", v1, C2, "c");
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
try { v10(v5, v1, C2); } catch (e) {}