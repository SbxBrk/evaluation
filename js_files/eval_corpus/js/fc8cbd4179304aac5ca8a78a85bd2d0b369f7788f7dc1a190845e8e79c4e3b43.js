
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-158452978,-1884816913,1073741824,65535,-16,1734933117,-9007199254740992,536870889,-2147483648,39902];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v6 = new Int16Array(v0);
FuzzerInjectionPoint(6);
    v6.toSorted();
FuzzerInjectionPoint(7);
    return Int16Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C1.constructor = f2;
FuzzerInjectionPoint(10);
const v8 = C1.constructor;
FuzzerInjectionPoint(11);
v8(v8, v0, f2, f2);