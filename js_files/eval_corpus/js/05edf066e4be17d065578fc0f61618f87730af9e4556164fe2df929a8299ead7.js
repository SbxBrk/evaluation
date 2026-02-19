
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
WeakSet[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    function f7(a8) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    a5.toString = f7;
FuzzerInjectionPoint(8);
    const v9 = { [WeakSet]: a6 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(C0);
FuzzerInjectionPoint(11);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v13.find(f4);