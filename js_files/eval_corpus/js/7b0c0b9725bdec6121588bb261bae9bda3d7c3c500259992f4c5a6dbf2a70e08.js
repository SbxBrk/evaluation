
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [55907.27578783571,631062.035585549,-544.6690833601697,0.38135605463131816,-0.0,1.0,-5.632830740521031,-176783.07564066525,-4.582854190241215e+307];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 136, { configurable: true, enumerable: true, get: f1, set: f1 });
FuzzerInjectionPoint(6);
const v4 = new Uint16Array(v0);
FuzzerInjectionPoint(7);
v4.toSorted();
FuzzerInjectionPoint(8);