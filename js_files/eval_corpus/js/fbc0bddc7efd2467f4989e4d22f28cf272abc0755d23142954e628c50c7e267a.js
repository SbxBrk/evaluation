
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-158452978,-1884816913,1073741824,65535,-16,1734933117,-9007199254740992,536870889,-2147483648,39902];
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = new Int16Array(v2);
FuzzerInjectionPoint(6);
    v8.toSorted();
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v2, 256, { value: Float64Array });
FuzzerInjectionPoint(10);
C3.constructor = f4;
FuzzerInjectionPoint(11);
const t10 = C3.constructor;
FuzzerInjectionPoint(12);
t10();