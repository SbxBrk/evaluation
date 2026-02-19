
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [55907.27578783571,631062.035585549,-544.6690833601697,0.38135605463131816,-0.0,1.0,-5.632830740521031,-176783.07564066525,-4.582854190241215e+307];
FuzzerInjectionPoint(2);
v1[75] = -8.477192422200723;
FuzzerInjectionPoint(3);
v1[7] = v1;
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v1, 136, { configurable: true, enumerable: true, get: f2, set: f2 });
FuzzerInjectionPoint(8);
const v5 = new Uint16Array(v1);
FuzzerInjectionPoint(9);
v5.toSorted();
FuzzerInjectionPoint(10);