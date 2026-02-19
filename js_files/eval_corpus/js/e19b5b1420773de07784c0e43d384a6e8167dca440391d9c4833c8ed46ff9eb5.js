
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = new Int16Array(3);
FuzzerInjectionPoint(5);
    v6.toSorted();
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C1.constructor = f2;
FuzzerInjectionPoint(9);
const v8 = C1.constructor;
FuzzerInjectionPoint(10);
v8(v8, v8, C1, v8);