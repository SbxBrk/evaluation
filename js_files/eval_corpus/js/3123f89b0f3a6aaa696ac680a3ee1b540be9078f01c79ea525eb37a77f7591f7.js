
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = [9.508825525315643,-1000.0,-3.0,785.2239556825937,-0.0,4.0,7.985652329596532e+307,665885.07836006,Infinity];
FuzzerInjectionPoint(5);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a9.fill(v1);
FuzzerInjectionPoint(8);
    const v12 = Array(4096);
FuzzerInjectionPoint(9);
    v12.fill(v2);
FuzzerInjectionPoint(10);
    JSON.stringify(v12);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F4(F4, v2, Array, v2);