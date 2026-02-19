
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [WeakSet];
FuzzerInjectionPoint(2);
v2.fill(5n);
FuzzerInjectionPoint(3);
const v4 = [55907.27578783571,631062.035585549,-544.6690833601697,0.38135605463131816,-0.0,1.0,-5.632830740521031,-176783.07564066525,-4.582854190241215e+307];
FuzzerInjectionPoint(4);
const v5 = v4.copyWithin(v2);
FuzzerInjectionPoint(5);
v5[2] = v5;
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return WeakSet;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v4, 136, { configurable: true, enumerable: true, get: f6, set: f6 });
FuzzerInjectionPoint(10);
const v9 = new Uint16Array(v4);
FuzzerInjectionPoint(11);
v9.toSorted();
FuzzerInjectionPoint(12);