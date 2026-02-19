
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
WeakSet[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    a5 ?? a5;
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return a8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7.e = f7;
FuzzerInjectionPoint(8);
    a4.toString = f7;
FuzzerInjectionPoint(9);
    const v9 = { [WeakSet]: a5 };
FuzzerInjectionPoint(10);
    v9.e = v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v12.find(f3);
FuzzerInjectionPoint(14);