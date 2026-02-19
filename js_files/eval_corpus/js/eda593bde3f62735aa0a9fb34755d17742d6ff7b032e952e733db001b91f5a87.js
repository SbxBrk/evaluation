
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(2);
const v1 = v0.indexOf(v0, v0);
FuzzerInjectionPoint(3);
const v2 = [55907.27578783571,631062.035585549,-544.6690833601697,0.38135605463131816,-0.0,1.0,-5.632830740521031,-176783.07564066525,-4.582854190241215e+307];
FuzzerInjectionPoint(4);
v2[110] = v1;
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v2, 136, { configurable: true, enumerable: true, get: f3, set: f3 });
FuzzerInjectionPoint(9);
const v6 = new Uint16Array(v2);
FuzzerInjectionPoint(10);
v6.toSorted();
FuzzerInjectionPoint(11);