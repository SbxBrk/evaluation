
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = ([4,-61572,9,1957989437,1073741824,128,-2])[Uint16Array];
FuzzerInjectionPoint(5);
function F5(a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F5.enumerable = F0;
FuzzerInjectionPoint(9);
F5.writable = v4;
FuzzerInjectionPoint(10);
const v10 = new Uint16Array(2200);
FuzzerInjectionPoint(11);
Reflect.defineProperty(v10, 9, F5);
FuzzerInjectionPoint(12);