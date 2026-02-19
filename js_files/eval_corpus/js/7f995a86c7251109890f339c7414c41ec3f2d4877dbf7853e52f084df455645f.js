
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ({}).constructor;
FuzzerInjectionPoint(3);
    v5.freeze(a3);
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 {

}
FuzzerInjectionPoint(8);
C7.get = f0;
FuzzerInjectionPoint(9);
const v10 = new Proxy(Int16Array, C7);
FuzzerInjectionPoint(10);
v10.of(Int16Array);