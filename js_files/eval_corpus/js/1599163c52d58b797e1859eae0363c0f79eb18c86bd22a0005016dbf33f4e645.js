
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ([4,-61572,9,1957989437,1073741824,128,-2])[f0];
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f4(a5) {
FuzzerInjectionPoint(9);
    return a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f0, Symbol.toPrimitive, { get: f3, set: f4 });
FuzzerInjectionPoint(12);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(13);