
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([4,-61572,9,1957989437,1073741824,128,-2])[Uint16Array];
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
F3.writable = v2;
FuzzerInjectionPoint(6);
const v8 = new Uint16Array(2200);
FuzzerInjectionPoint(7);
Reflect.defineProperty(v8, 9, F3);
FuzzerInjectionPoint(8);