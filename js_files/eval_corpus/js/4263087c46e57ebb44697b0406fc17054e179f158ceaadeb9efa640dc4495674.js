
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    return C0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C1.set = f2;
FuzzerInjectionPoint(9);
function f4(a5) {
FuzzerInjectionPoint(10);
    return a5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(Int16Array, "a", { set: f4 });
FuzzerInjectionPoint(13);
const v7 = new Proxy(Int16Array, C1);
FuzzerInjectionPoint(14);
v7.a = v7;